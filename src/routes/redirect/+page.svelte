<script>
  import Intro from '$lib/components/Intro.svelte'
</script>

<svelte:head><title>Stanford Math Tournament</title></svelte:head>
<div class="wrap page">
  <Intro
    title="Stanford Math Tournament"
    intro="Looking for a tournament or a past problem?"
  />
  <div class="actions">
    <a href="/" class="button">Visit SMT</a><a
      href="/past-tests/problems"
      class="text-link">Browse past problems</a
    >
  </div>
</div>
