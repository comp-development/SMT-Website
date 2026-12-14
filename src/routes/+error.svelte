<script>
  import { page } from '$app/stores'
  import Intro from '$lib/components/Intro.svelte'
  import { current } from '$lib/editions'
</script>

<svelte:head
  ><title>{$page.status} · Stanford Math Tournament</title></svelte:head
>
<div class="wrap page">
  <Intro
    title={$page.status === 404 ? 'Page not found' : 'Error ' + $page.status}
    image={current.track}
    intro={$page.status === 404
      ? 'This page does not exist or may have moved. Head back to the homepage or browse past problems.'
      : 'Something went wrong while loading this page. Please try again in a few minutes.'}
  />
  <div class="actions">
    <a class="button" href="/">Go home</a><a
      class="text-link"
      href="/past-tests/problems">Past problems</a
    >
  </div>
</div>
