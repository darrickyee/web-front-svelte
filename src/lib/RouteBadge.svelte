<script lang="ts">
  let { route_id, route_color, route_text_color } = $props();
</script>

<div
  class="route-badge"
  style="background-color: #{route_color}; color: #{route_text_color}"
>
  {route_id}
</div>

<style>
  .route-badge {
    border-radius: 6px;
    font-weight: bold;
    padding: 4px;
    margin: 2px;
    align-content: center;
    text-align: center;
    width: 8em;
  }
</style>
