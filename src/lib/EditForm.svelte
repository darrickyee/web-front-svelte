<script lang="ts">
  import '@awesome.me/webawesome/dist/components/input/input.js';
  import '@awesome.me/webawesome/dist/components/option/option.js';
  import '@awesome.me/webawesome/dist/components/select/select.js';
  import '@awesome.me/webawesome/dist/components/textarea/textarea.js';
  import '@awesome.me/webawesome/dist/components/checkbox/checkbox.js';
  import '@awesome.me/webawesome/dist/components/button/button.js';
  import '@vaadin/combo-box';

  const items = [
    'Acer rubrum',
    'Acer saccharum',
    'Achillea millefolium',
    "Achillea millefolium 'Pink Grapefruit'",
    "Achillea millefolium 'Terracotta'",
    "Achillea 'Milly Rock Rose'",
    "Achillea 'Moonshine'",
    'Acorus americanus',
    'Actaea racemosa',
    'Agalinis purpurea',
    'Agastache foeniculum',
    "Agastache foeniculum 'Blue Fortune'",
    'Ageratina altissima (Syn. Eupatorium rugosum)',
    'Agrostis hyemalis',
    'Agrostis perennans',
    'Agrostis scabra',
    'Allium cernuum',
    'Amelanchier arborea',
    'Amelanchier canadensis',
    'Amelanchier laevis',
    "Amelanchier laevis 'Spring Flurry'",
    'Amorpha canescens',
    'Amorpha fruticosa',
    'Amsonia tabernaemontana',
    'Anaphalis margaritacea',
    'Andropogon gerardii',
    'Andropogon glomeratus',
    'Andropogon virginicus',
    'Anemone canadensis',
  ];
</script>

<form class="input-validation-required">
  <wa-input name="stop-id" label="Stop ID" required></wa-input>
  <br />
  <wa-input name="route-id" label="Route ID" required></wa-input>
  <br />
  <wa-select label="Direction" with-clear required>
    <wa-option value="0">Outbound</wa-option>
    <wa-option value="1">Inbound</wa-option>
  </wa-select>
  <vaadin-combo-box label="Select something:" {items}></vaadin-combo-box>
  <br />
  <wa-button appearance="filled" type="submit" variant="neutral"
    >Submit</wa-button
  >
</form>
