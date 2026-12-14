<script>
  import Intro from '$lib/components/Intro.svelte'
</script>

<svelte:head><title>Stanford Math Tournament</title></svelte:head>
<div class="wrap page">
  <Intro
    title="Stanford Math Tournament"
    intro="This link does not point to a specific page. Visit the SMT homepage or browse past problems."
  />
  <div class="actions">
    <a href="/" class="button">SMT homepage</a><a
      href="/past-tests/problems"
      class="text-link">Browse past problems</a
    >
  </div>
</div>
