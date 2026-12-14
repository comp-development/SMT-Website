<script>
  import { current, mini } from '$lib/editions'
  import Intro from './Intro.svelte'
  export let title
  export let questions
  export let sections
  export let year
  export let online = false
  export let middle = false
  $: archived = middle || year !== current.year
  $: image = middle
    ? year === mini.year
      ? mini.crest
      : '/SM3OFFICIALLOGO_vectorized.svg'
    : archived
    ? '/SMT Color.png'
    : current.poster
  $: label =
    (archived ? 'Tournament archive · ' : '') +
    (middle ? 'Middle school' : online ? 'Worldwide' : 'At Stanford')
  $: intro = archived
    ? 'This event has ended. The information below reflects the original tournament, including its registration deadlines.'
    : online
    ? 'Compete from anywhere in the world. Register with friends from different schools or join as an individual.'
    : 'Join 800 US high school students at Stanford University for a weekend of team and individual competition.'
</script>

<svelte:head><title>{title}</title></svelte:head>
<div class="wrap page">
  <Intro {title} {label} {intro} {image}>
    {#if archived}<a class="text-link" href="/past-tests/problems#events"
        >All tournaments</a
      >
    {:else}<a class="text-link" href={online ? current.campus : current.online}
        >{online
          ? 'Prefer to compete at Stanford?'
          : 'Looking for SMT Online?'}</a
      >{/if}
  </Intro>
  <div class="guide">
    <nav aria-label="On this page">
      {#each sections as [id, name]}<a href={'#' + id}>{name}</a>{/each}
      <a href="#faq">FAQ</a>
      <a href="/rules">Rules ↗</a><a href="/past-tests/problems"
        >Past problems ↗</a
      >
    </nav>
    <article>
      <slot />
      <section id="faq">
        <h2>FAQ</h2>
        {#each questions as item}
          <details>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        {/each}
      </section>
    </article>
  </div>
</div>

<style>
  .text-link {
    margin-top: 18px;
  }
  .guide {
    display: grid;
    grid-template-columns: minmax(210px, 24%) minmax(0, 1fr);
    gap: 5%;
    align-items: start;
  }
  nav {
    display: grid;
    position: sticky;
    top: 24px;
    border-top: var(--edge);
  }
  nav a {
    font-size: 16px;
    font-weight: 700;
    padding: 13px 4px;
    border-bottom: 1px solid var(--line);
    text-decoration: none;
  }
  nav a:hover {
    background: var(--tint);
  }
  article {
    color: var(--copy);
    overflow-wrap: anywhere;
  }
  article :global(section) {
    margin-top: 52px;
  }
  article :global(section:first-child) {
    margin-top: 0;
  }
  article :global(#overview) {
    border: var(--edge);
    background: var(--tint);
    box-shadow: 0 4px var(--ink);
    padding: clamp(20px, 3vw, 42px);
    border-radius: 20px;
  }
  article :global(h2) {
    font-size: clamp(31px, 3vw, 46px);
    margin: 0 0 24px;
  }
  article :global(h3) {
    font-size: clamp(23px, 2vw, 30px);
    margin: 28px 0 12px;
  }
  article :global(p) {
    margin-top: 16px;
  }
  article :global(p:first-child) {
    margin-top: 0;
  }
  article :global(li + li) {
    margin-top: 12px;
  }
  article :global(ul) {
    padding-left: 1.3em;
  }
  article :global(a) {
    font-weight: 700;
    color: var(--ink);
  }
  article :global(.text-link) {
    margin: 12px 18px 0 0;
  }
  article :global(.timeline) {
    list-style: none;
    margin: 0 0 0 8px;
    padding-left: 28px;
    border-left: 2px solid var(--ink);
  }
  article :global(.timeline li) {
    position: relative;
    padding: 4px 0;
  }
  article :global(.timeline li:before) {
    content: '';
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 2px solid var(--ink);
    background: var(--accent);
    position: absolute;
    top: 8px;
    left: -38px;
  }
  article :global(dl) {
    margin: 0;
  }
  article :global(dl div) {
    display: grid;
    grid-template-columns: 125px 1fr;
    gap: 8px;
    border-top: 1px solid var(--line);
    padding: 12px 0;
  }
  article :global(dt) {
    font-weight: 700;
  }
  article :global(dd) {
    margin: 0;
  }
  article :global(.official) {
    width: 110px;
    margin-top: 22px;
  }
  details {
    border-top: 1px solid var(--line);
    padding: 18px 0;
  }
  summary {
    display: flex;
    justify-content: space-between;
    gap: 24px;
    font-weight: 700;
    color: var(--ink);
  }
  summary:after {
    content: '+';
    font-size: 24px;
    line-height: 1;
  }
  details[open] summary:after {
    content: '−';
  }
  @media (max-width: 880px) {
    .guide {
      display: block;
    }
    nav {
      position: static;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      border: 0;
      margin-bottom: 30px;
    }
    nav a {
      padding: 8px 12px;
      border-radius: 20px;
      border: 1px solid var(--ink);
      font-size: 14px;
    }
    article :global(dl div) {
      grid-template-columns: 94px 1fr;
    }
  }
  @media (max-width: 480px) {
    article :global(dl div) {
      display: block;
    }
  }
</style>
