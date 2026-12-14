<script>
  import Intro from '$lib/components/Intro.svelte'
  import { current } from '$lib/editions'
</script>

<svelte:head><title>Registration · SMT</title></svelte:head>
<div class="wrap page">
  <Intro
    title="SMT {current.year} registration"
    image={current.poster}
    intro="Campus applications and online registration are not open yet. Review eligibility and format details below, or join the mailing list for date announcements."
  />
  <div class="actions">
    <a class="button" href={current.campus}>SMT at Stanford</a>
    <a class="button outline" href={current.online}>SMT Online</a>
  </div>
</div>
