<script lang="ts">
  import { onDestroy, onMount } from 'svelte';

  import { type EntryData } from './assets/ts/types';
  import '@awesome.me/webawesome/dist/styles/webawesome.css';
  import '@awesome.me/webawesome/dist/components/button/button.js';
  import '@awesome.me/webawesome/dist/components/icon/icon.js';
  import '@awesome.me/webawesome/dist/components/page/page.js';
  import '@awesome.me/webawesome/dist/components/tab-group/tab-group.js';
  import '@awesome.me/webawesome/dist/components/tab-panel/tab-panel.js';
  import '@awesome.me/webawesome/dist/components/tab/tab.js';
  import Predictions from './lib/Predictions.svelte';

  const PORT = $state(8001);
  let entries: EntryData[] = $state([]);
  let numEntries = $state(5);

  let currentGroup = $state('Default');

  let groups = $derived([...new Set(entries.map(entry => entry.group))]);

  let routeInput = $state('');
  let stopInput = $state('');
  let directionInput = $state(0);

  function handleSubmit(event: Event) {
    event.preventDefault();
    const post_body = {
      group_id: 'Default',
      stop_id: stopInput,
      route_id: routeInput,
      direction_id: parseInt(directionInput),
    };

    console.log(post_body);

    if (stopInput && routeInput && directionInput) {
      fetch(`http://localhost:${PORT}/entry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post_body),
      });
    }
  }
</script>

<wa-page>
  <div slot="navigation">
    <label for="stop-input">Select stop:</label>
    <input
      type="text"
      id="stop-input"
      onchange={handleSubmit}
      bind:value={stopInput}
    />
    <label for="route-input">Select route:</label>
    <input
      type="text"
      id="route-input"
      onchange={handleSubmit}
      bind:value={routeInput}
    />
    <label for="direction-input">Select direction:</label>
    <input
      type="text"
      id="direction-input"
      onchange={handleSubmit}
      bind:value={directionInput}
    />
    <label for="num-input">Number of entries:</label>
    <input type="number" id="num-input" bind:value={numEntries} />
  </div>

  <wa-tab-group>
    <wa-tab panel="tab-1">Tab 1 </wa-tab>
    <wa-tab panel="tab-2">Tab 2</wa-tab>
    <wa-tab-panel name="tab-1">
      <Predictions {currentGroup} {numEntries} {PORT} />
    </wa-tab-panel>
    <wa-tab-panel name="tab-2"> Content 2 </wa-tab-panel>
    <wa-button slot="nav" tabindex="-1" appearance="plain" size="small"
      ><wa-icon name="plus" style="font-size: 1em;"></wa-icon></wa-button
    >
  </wa-tab-group>
</wa-page>

<style>
  @import url('https://fonts.cdnfonts.com/css/helvetica-neue-55');
  @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');
  :root {
    --wa-font-family-body: 'Inter', Helvetica, sans-serif;
    --wa-font-family-heading: 'Inter', Helvetica, sans-serif;
  }

  wa-tab-group wa-button {
    position: relative;
    top: 0.5em;
    left: -1em;
  }
</style>
