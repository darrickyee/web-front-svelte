<script lang="ts">
  import { onDestroy, onMount } from 'svelte';

  import {
    type EntryData,
    type PredictionResponseItem,
  } from './assets/ts/types';

  // import '@awesome.me/webawesome/dist/styles/themes/awesome.css';
  import '@vaadin/vaadin-lumo-styles/lumo.css'
  import '@awesome.me/webawesome/dist/styles/webawesome.css';
  import '@awesome.me/webawesome/dist/components/button/button.js';
  import '@awesome.me/webawesome/dist/components/icon/icon.js';
  import '@awesome.me/webawesome/dist/components/page/page.js';
  import '@awesome.me/webawesome/dist/components/tab-group/tab-group.js';
  import '@awesome.me/webawesome/dist/components/tab-panel/tab-panel.js';
  import '@awesome.me/webawesome/dist/components/tab/tab.js';
  import Predictions from './lib/Predictions.svelte';
  import EditForm from './lib/EditForm.svelte';

  import { fade } from 'svelte/transition';

  const PORT = $state(8000);
  let entries: EntryData[] = $state([]);

  let numEntries = $state(5);

  let currentGroup = $state('Default');

  let groups = $derived(
    ['Default'].concat([
      ...new Set(
        entries.map(entry => entry.group).filter(g => g !== 'Default'),
      ),
    ]),
  );

  let routeInput = $state('');
  let stopInput = $state('');
  let directionInput = $state(0);

  async function fetchEntries() {
    await fetch(`http://localhost:${PORT}/entries`)
      .then(r => r.json())
      .then(j => (entries = j));
  }

  onMount(() => {
    fetchEntries();

    const tabGroup = document.querySelector('wa-tab-group');
    tabGroup?.addEventListener('wa-tab-show', () => {
      fetchEntries();
    });
  });

  function handleSubmit(event: Event) {
    event.preventDefault();
    const post_body = {
      group_id: 'Default',
      stop_id: stopInput,
      route_id: routeInput,
      direction_id: parseInt(directionInput),
    };

    if (stopInput && routeInput && directionInput) {
      fetch(`http://localhost:${PORT}/entry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post_body),
      });
    }
  }
</script>

<wa-page class="wa-theme-awesome">
  <div slot="header" id="header"><h3>My Awesome Web App</h3></div>
  <div slot="navigation" id="nav-menu">
    <EditForm></EditForm>
  </div>
  <wa-tab-group active="tab-{currentGroup}">
    <!-- <wa-tab panel="tab-Default">Default</wa-tab>
    <wa-tab-panel name="tab-Default">
      <Predictions group="Default" {entries} {numEntries} {PORT} />
    </wa-tab-panel> -->
    {#each groups as group}
      <wa-tab panel="tab-{group}">{group}</wa-tab>
      <wa-tab-panel name="tab-{group}">
        <Predictions {group} {entries} {numEntries} {PORT} />
      </wa-tab-panel>
    {/each}
    <wa-button slot="nav" tabindex="-1" appearance="plain" size="s"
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

  wa-page {
    --main-width: 800px;
  }

  wa-page::part(navigation) {
    width: 320px;
  }
  #header {
    border-bottom: #cccccc;
    border-bottom-style: double;
    justify-content: center;
  }

  wa-tab-group wa-button {
    position: relative;
    top: 0.5em;
    left: -1em;
  }
</style>
