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
    title={$page.status === 404 ? 'Page not found' : 'Something went wrong'}
    label={'Error ' + $page.status}
    image={current.track}
    intro={$page.status === 404
      ? 'We couldn’t find this page. Try the homepage or browse the problem archive.'
      : 'Please try again in a few minutes.'}
  />
  <div class="actions">
    <a class="button" href="/">Go home</a><a
      class="text-link"
      href="/past-tests/problems">Past problems</a
    >
  </div>
</div>
