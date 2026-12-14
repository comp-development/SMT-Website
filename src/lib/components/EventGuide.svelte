<script>
  import { current, editions } from '$lib/editions'
  import { onMount } from 'svelte'
  import { afterNavigate } from '$app/navigation'
  let expanded = false
  let article, menuButton, nav
  let guideSections
  let active = 'overview'
  let pinned = false
  export let title
  export let questions
  export let sections
  export let year
  export let online = false
  export let middle = false
  $: contents = [...sections, ['faq', 'FAQ']]
  $: activeLabel = contents.find(([id]) => id === active)?.[1]

  function updateSection() {
    if (!guideSections?.length) return
    const readingLine = Math.max(96, window.innerHeight / 3)
    let currentSection = guideSections[0]
    for (const section of guideSections) {
      if (section.getBoundingClientRect().top > readingLine) break
      currentSection = section
    }
    active =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 1
        ? 'faq'
        : currentSection.id
    pinned = article.getBoundingClientRect().top <= 80
  }

  afterNavigate(() => {
    expanded = false
    updateSection()
  })
  onMount(() => {
    guideSections = article.querySelectorAll(':scope > section[id]')
    updateSection()
    const observer = new ResizeObserver(updateSection)
    observer.observe(article)
    return () => observer.disconnect()
  })

  function closeMenu(event) {
    if (expanded && event.key === 'Escape') {
      expanded = false
      menuButton.focus()
    }
  }
  function closeOutside(event) {
    if (expanded && !nav.contains(event.target)) expanded = false
  }
  $: archived = middle || year !== current.year
  $: image = middle
    ? editions.SM3[year]?.crest ?? '/SM3OFFICIALLOGO_vectorized.svg'
    : editions.SMT[year]?.poster
  $: [eventName, suffix = ''] = title.split(' ' + year)
  $: name = eventName.replace(' (SM3)', '')
  $: intro = archived
    ? 'This event has ended. Original details are below.'
    : online
    ? 'Compete from anywhere in the world. Sign up with any team or as an individual.'
    : 'Compete in person at Stanford with 800 US high school students in team and individual rounds.'
</script>

<svelte:window
  on:scroll={updateSection}
  on:resize={updateSection}
  on:keydown={closeMenu}
  on:focusin={closeOutside}
  on:click={closeOutside}
/>
<svelte:head><title>{title}</title></svelte:head>
<div class="wrap page">
  <div class="masthead" class:illustrated={image}>
    <h1 aria-label={title}>
      {name}
      <span class="year">{year}{suffix}</span>
    </h1>
    {#if image}<img class:middle src={image} alt="" />{/if}
    <p>{intro}</p>
  </div>
  <div class="guide">
    <nav aria-label="On this page" class:pinned bind:this={nav}>
      <div class="jump">
        <button
          type="button"
          bind:this={menuButton}
          aria-expanded={expanded}
          aria-controls="guide-links"
          on:click={() => (expanded = !expanded)}
        >
          {#if pinned}<span class="marker">{activeLabel}</span>{:else}On this
            page{/if}
          <svg aria-hidden="true" width="14" height="9" viewBox="0 0 14 9">
            <path
              d="M1 1 7 7 13 1"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            />
          </svg>
        </button>
        {#if archived}<a class="related" href="/past-tests/problems#events"
            >All past tournaments</a
          >{/if}
      </div>
      <div class="links" id="guide-links" class:expanded>
        {#each contents as [id, name]}<a
            href={'#' + id}
            aria-current={id === active ? 'location' : undefined}
            on:click={() => (expanded = false)}
            ><span class:marker={id === active}>{name}</span></a
          >{/each}
        <a href="/rules">Rules ↗</a><a href="/past-tests/problems"
          >Past problems ↗</a
        >
        {#if archived}
          <a class="archive-link related" href="/past-tests/problems#events"
            >All past tournaments</a
          >
        {:else}
          <a class="related" href={online ? current.campus : current.online}
            >{online ? 'See SMT at Stanford' : 'See SMT Online'}</a
          >
        {/if}
      </div>
    </nav>
    <article bind:this={article}>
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
  .masthead {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    column-gap: 5%;
    row-gap: 18px;
    padding-block: clamp(40px, 4.2vw, 70px);
  }
  h1 {
    max-width: 16ch;
    line-height: 0.99;
    font-size: clamp(48px, 5.9vw, 86px);
    text-wrap: balance;
    grid-column: 1;
  }
  .year {
    position: relative;
    display: inline-block;
    white-space: nowrap;
    font: normal 0.72em/1 Hand;
    letter-spacing: -0.045em;
    transform: rotate(-5deg);
    vertical-align: 0.08em;
    isolation: isolate;
  }
  .year:before {
    position: absolute;
    content: '';
    inset: 56% -5% 0;
    z-index: -1;
    background: var(--accent);
    clip-path: polygon(
      0 22%,
      94% 0,
      98% 18%,
      96% 37%,
      100% 67%,
      96% 84%,
      2% 100%,
      5% 75%,
      0 56%
    );
  }
  .masthead p {
    grid-column: 1;
    color: var(--copy);
    font-size: clamp(17px, 1.45vw, 21px);
    line-height: 1.45;
    max-width: 62ch;
    text-wrap: pretty;
  }
  .masthead img {
    grid-column: 2;
    grid-row: 1/3;
    width: clamp(132px, 13vw, 194px);
    transform: rotate(6deg);
    mix-blend-mode: multiply;
    margin-right: min(4vw, 60px);
  }
  .masthead img.middle {
    transform: none;
    width: clamp(160px, 16vw, 232px);
  }
  .guide {
    display: grid;
    grid-template-columns: minmax(210px, 24%) minmax(0, 1fr);
    gap: 6%;
    align-items: start;
    border-top: var(--edge);
    padding-top: clamp(26px, 3vw, 44px);
  }
  nav {
    position: sticky;
    top: 20px;
    font-size: 16px;
    font-weight: 700;
  }
  .jump button,
  .archive-link {
    display: none;
  }
  nav a {
    display: block;
    padding: 12px 0;
    border-bottom: 1px solid var(--line);
    text-decoration: none;
  }
  nav a:hover,
  .related {
    text-decoration: underline;
  }
  .marker {
    background: linear-gradient(
      transparent 55%,
      var(--accent) 55% 95%,
      transparent 95%
    );
    padding-inline: 3px;
    margin-inline: -3px;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }
  .jump a:before {
    content: '←';
    margin-right: 8px;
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
    .masthead {
      padding-block: 30px 22px;
      row-gap: 16px;
      column-gap: 10px;
    }
    h1 {
      font-size: clamp(33px, 9.2vw, 57px);
    }
    .illustrated h1 {
      font-size: clamp(27px, 8.65vw, 54px);
    }
    .masthead p {
      grid-column: 1/-1;
      font-size: 16px;
    }
    .masthead img,
    .masthead img.middle {
      width: min(23vw, 128px);
      margin: 0;
      grid-row: 1;
    }
    .masthead img:not(.middle) {
      width: min(19vw, 106px);
      margin-right: 1.5vw;
    }
    .guide {
      display: block;
      padding-top: 0;
    }
    nav {
      top: 0;
      z-index: 2;
      background: var(--paper);
      border-bottom: 1px solid var(--ink);
      margin-bottom: 26px;
      font-size: 15px;
    }
    .jump {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .jump button {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 13px 0;
      flex: 1;
      text-align: left;
      line-height: 1.55;
    }
    nav:not(.pinned) .jump:has(a) button {
      flex: none;
    }
    .pinned .jump a {
      display: none;
    }
    .pinned .archive-link {
      display: block;
    }
    .jump a {
      border-bottom: none;
    }
    .jump a:before {
      display: none;
    }
    .jump button[aria-expanded='true'] svg {
      transform: rotate(180deg);
    }
    .links:not(.expanded) {
      display: none;
    }
    .links.expanded {
      position: absolute;
      width: 100%;
      background: var(--paper);
      max-height: 60dvh;
      overflow: auto;
      border-bottom: var(--edge);
    }
    .links a {
      padding-inline: 5px;
      border-bottom: 0;
      border-top: 1px solid var(--line);
    }
    article :global(section[id]) {
      scroll-margin-top: 74px;
    }
    article :global(dl div) {
      grid-template-columns: 95px 1fr;
    }
    article :global(h2) {
      margin-bottom: 16px;
    }
    article :global(section) {
      margin-top: 36px;
    }
  }
  @media (max-width: 370px) {
    nav {
      font-size: 14px;
    }
    article :global(dl div) {
      grid-template-columns: 82px 1fr;
    }
  }
</style>
