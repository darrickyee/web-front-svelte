<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import { fade, fly } from 'svelte/transition';
  import Prediction from './Prediction.svelte';
  import {
    type EntryData,
    type PredictionResponseItem,
  } from '../assets/ts/types';

  let { currentGroup, numEntries, PORT } = $props();

  let entries: EntryData[] = $state([]);
  let predictions: PredictionResponseItem[] = $state([]);

  let currentDateTime = $state(Date.now());
  let currentEntries = $derived(
    entries.filter(entry => entry.group == currentGroup),
  );
  let currentPredictions: PredictionResponseItem[] = $derived(
    currentEntries.reduce(
      (prev, entry) =>
        prev.concat(
          predictions.filter(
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

  async function fetchEntries() {
    await fetch(`http://localhost:${PORT}/entries`)
      .then(r => r.json())
      .then(j => (entries = j));
  }

  async function streamPredictions() {
    await fetchEntries();
    evtSource = new EventSource(`http://localhost:${PORT}/stream`);
    evtSource.onmessage = e => {
      predictions = JSON.parse(e.data);
      console.log(predictions);
    };
  }

  onMount(() => {
    console.log(`Mounted Predictions: using port ${PORT}`);
    streamPredictions();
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
    <h2 in:fly|global={{ y: 200, duration: 500 }} out:fade>{stop_name}</h2>
    {#each currentPredictions
      .filter(pred => pred.stop_name == stop_name)
      .filter( entry => (entry.departure_time ? Date.parse(entry.departure_time) > currentDateTime : false), )
      .sort((a, b) => (a.departure_time < b.departure_time ? -1 : 1))
      .slice(0, numEntries) as entry}
      <span in:fly|global={{ y: 200, duration: 500 }} out:fade>
        <Prediction {...entry} {currentDateTime}></Prediction></span
      >
    {/each}
  {/each}
</div>

<style>
  .prediction-container {
    display: grid;
    padding: 2px;
    margin: 2px;
    flex-shrink: 0;
  }
</style>
