<script lang="ts">
  // let { route_id, trip_headsign, route_color, route_text_color } = $props();
  let entry = $props();
  import RouteBadge from './RouteBadge.svelte';
</script>

<div class="route-option">
  <RouteBadge
    route_id={entry.route_id}
    route_color={entry.route_color}
    route_text_color={entry.route_text_color}
  />
  <div class="route-info">{entry.trip_headsign}</div>
</div>

<style>
  .route-option {
    display: grid;
    grid-template-columns: 1fr 4fr;
    align-content: center;
  }
  .route-info {
    text-align: left;
    align-content: center;
    padding: 6px;
  }
</style>
