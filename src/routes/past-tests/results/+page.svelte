<script>
  import { results } from '$lib/editions'
  import Intro from '$lib/components/Intro.svelte'
  import ResourceList from '$lib/components/ResourceList.svelte'
</script>

<svelte:head><title>Past results · SMT</title></svelte:head>
<div class="wrap page">
  <Intro
    title="Past results"
    intro="Open the published results for a tournament or explore past problems and solutions."
  >
    <a class="text-link" href="/past-tests/problems">Browse past problems</a>
  </Intro>
  <ResourceList resources={results} />
</div>

<style>
  .text-link {
    margin-top: 18px;
  }
</style>
