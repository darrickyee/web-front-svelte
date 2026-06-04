<script lang="ts">
  import RouteOption from './RouteOption.svelte';
  import { type PredictionResponseItem } from '../assets/ts/types';
  let {
    departure_time,
    currentDateTime,
    stop_name,
    route_id,
    route_color,
    route_text_color,
    trip_headsign,
  } = $props();
  let departure_seconds = $derived(
    (Date.parse(departure_time) - currentDateTime) / 1000,
  );
  let eta = $derived(
    departure_seconds <= 30
      ? 'ARR'
      : `${Math.floor(departure_seconds / 60)}:${String(Math.round(departure_seconds % 60)).padStart(2, '0')}`,
  );
</script>

<div class="route-eta">
  <RouteOption {route_id} {route_color} {route_text_color} {trip_headsign}
  ></RouteOption>
  <p>{eta}</p>
</div>

<style>
  .route-eta {
    display: grid;
    grid-template-columns: 4fr 1fr;
    padding: 2px;
    margin: 2px;
  }
</style>
