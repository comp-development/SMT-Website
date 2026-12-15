<script>
  import { page } from '$app/stores'
  import cards from '$lib/social.json'

  $: card = !$page.error && cards[$page.route.id]
  $: format = (value) =>
    value.replace(/\{(tournament|year)\}/g, (_, key) => $page.params[key])
  $: image = card && new URL(format(card.image), $page.url).href
</script>

<svelte:head>
  {#if card}
    <meta name="description" content={format(card.description)} />
    <meta property="og:site_name" content={cards.siteName} />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={$page.url.origin + $page.url.pathname} />
    <meta property="og:title" content={format(card.title)} />
    <meta property="og:description" content={format(card.description)} />
    <meta property="og:image" content={image} />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content={format(card.alt)} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={format(card.title)} />
    <meta name="twitter:description" content={format(card.description)} />
    <meta name="twitter:image" content={image} />
    <meta name="twitter:image:alt" content={format(card.alt)} />
  {/if}
</svelte:head>
