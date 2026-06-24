<script lang="ts">
  import { onDestroy, onMount, tick } from 'svelte';
  import { fade, fly } from 'svelte/transition';
  import Prediction from './Prediction.svelte';
  import {
    type EntryData,
    type PredictionResponseItem,
  } from '../assets/ts/types';

  let { group, entries, numEntries, PORT } = $props();

  let predictions: PredictionResponseItem[] = $state([]);
  let currentDateTime = $state(Date.now());

  let currentEntries = $derived(
    entries.filter((entry: EntryData) => entry.group == group),
  );
  let currentPredictions: PredictionResponseItem[] = $derived(
    currentEntries.reduce(
      (prev: PredictionResponseItem[], entry: EntryData) =>
        prev.concat(
          (predictions as PredictionResponseItem[]).filter(
            pred =>
              (pred.stop_id == entry.stop_id ||
                pred.parent_station == entry.stop_id) &&
              pred.route_id == entry.route_id &&
              pred.direction_id == parseInt(entry.direction_id),
          ),
        ),
      [] as PredictionResponseItem[],
    ),
  );

  let currentStops = $derived(
    [...new Set(currentPredictions.map(pred => pred.stop_name))].sort(),
  );

  let evtSource: EventSource;

  async function streamPredictions() {
    evtSource = new EventSource(
      `http://localhost:${PORT}/stream?group=${group}`,
    );
    evtSource.onmessage = e => {
      predictions = JSON.parse(e.data);
    };
  }

  onMount(() => {
    streamPredictions();
    console.log(`Mounted Predictions: using port ${PORT}`);
    const currentDateTimeInterval = setInterval(() => {
      currentDateTime = Date.now();
    }, 1000);

    return () => {
      clearInterval(currentDateTimeInterval);
    };
  });

  onDestroy(() => {
    evtSource.close();
  });
</script>

<div class="prediction-container">
  {#each currentStops as stop_name}
    <h3 in:fly|global={{ y: 200, duration: 500 }} out:fade>{stop_name}</h3>
    {#each currentPredictions
      .filter(pred => pred.stop_name == stop_name)
      .filter( entry => (entry.departure_time ? Date.parse(entry.departure_time) > currentDateTime : false), )
      .sort((a, b) => (a.departure_time < b.departure_time ? -1 : 1))
      .slice(0, numEntries) as entry}
      <span
        class="prediction-span"
        in:fly|global={{ y: 200, duration: 500 }}
        out:fade
      >
        <Prediction {...entry} {currentDateTime}></Prediction></span
      >
    {/each}
  {/each}
</div>

<style>
  .prediction-container {
    padding: 0.2em;
    margin: 0.5em;
    padding-top: 1em;
    flex-shrink: 0;
  }
  h3 {
    margin-bottom: 0.25em;
    margin-top: 0.5em;
  }
</style>
