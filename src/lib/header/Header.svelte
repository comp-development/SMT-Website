<script>
  import { tick } from 'svelte'
  import { afterNavigate } from '$app/navigation'
  import { page } from '$app/stores'
  import { current, mini } from '$lib/editions'
  export let subscribe
  let mobile = false
  let expanded = false
  let nav, toggle, events
  const links = [
    ['Past problems', '/past-tests/problems'],
    ['Puzzlehunt', '/puzzlehunt'],
    ['Rules', '/rules'],
    ['Our team', '/our-team'],
    ['Partners', '/partners'],
  ]
  const competitions = [
    [`SMT ${current.year} at Stanford`, current.campus],
    [`SMT ${current.year} Online`, current.online],
    [`Mini Math Meet ${mini.year}`, mini.url],
    ['Tournament archive', '/past-tests/problems#events'],
    ['Results', '/past-tests/results'],
  ]
  function close() {
    mobile = expanded = false
  }
  async function toggleMenu() {
    mobile = !mobile
    if (mobile) {
      await tick()
      events.focus({ preventScroll: true })
    } else close()
  }
  function escape(e) {
    if (e.key !== 'Escape') return
    if (expanded) {
      expanded = false
      events.focus()
    } else if (mobile) {
      mobile = false
      toggle.focus()
    }
  }
  function outside(e) {
    if (!nav || !toggle || !events) return
    if (!nav.contains(e.target) && !toggle.contains(e.target)) close()
    else if (!events.parentElement.contains(e.target)) expanded = false
  }
  afterNavigate(close)
</script>

<svelte:window on:keydown={escape} on:click={outside} on:focusin={outside} />
<header>
  <div class="wrap">
    <a href="/" class="brand" aria-label="Stanford Math Tournament home"
      ><img src="/SMT White.png" alt="SMT logo" width="60" height="61" /></a
    >
    <nav aria-label="Main" class:mobile bind:this={nav} id="main-nav">
      <div class="events">
        <button
          bind:this={events}
          on:click={() => (expanded = !expanded)}
          aria-expanded={expanded}
          aria-controls="tournaments"
          >Tournaments <svg width="14" height="14" aria-hidden="true"
            ><path
              d="M2 5 7 10 12 5"
              stroke="currentColor"
              stroke-width="2"
              fill="none"
            /></svg
          ></button
        >
        <div id="tournaments" hidden={!expanded}>
          {#each competitions as [label, url]}<a href={url} on:click={close}
              >{label}</a
            >{/each}
        </div>
      </div>
      {#each links as [label, url]}
        <a
          href={url}
          aria-current={$page.url.pathname === url ? 'page' : undefined}
          on:click={close}>{label}</a
        >
      {/each}
    </nav>
    <button class="button outline" on:click={subscribe}
      ><svg
        aria-hidden="true"
        viewBox="0 0 22 18"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        ><rect x="1" y="2" width="20" height="14" rx="2" /><path
          d="M1 4 11 10 21 4"
        /></svg
      >Mailing list</button
    >
    <button
      class="toggle"
      bind:this={toggle}
      aria-label={mobile ? 'Close menu' : 'Open menu'}
      aria-expanded={mobile}
      aria-controls="main-nav"
      on:click={toggleMenu}
    >
      <svg aria-hidden="true" width="24" height="24"
        ><path
          d={mobile ? 'M3 3L21 21M21 3L3 21' : 'M0 4H24M0 12H24M0 20H24'}
          stroke="currentColor"
          stroke-width="2.5"
        /></svg
      >
    </button>
  </div>
</header>

<style>
  header {
    position: relative;
    z-index: 5;
    background: var(--ink);
    color: var(--paper);
  }
  .wrap,
  nav,
  .events button {
    display: flex;
    align-items: center;
  }
  .wrap {
    height: clamp(80px, 6.2vw, 90px);
    gap: clamp(32px, 4vw, 64px);
  }
  a {
    text-decoration: none;
  }
  .brand img {
    width: auto;
    height: clamp(52px, 4.2vw, 62px);
  }
  nav {
    gap: clamp(20px, 2.35vw, 38px);
    font-size: clamp(15px, 1.23vw, 18px);
    font-weight: 700;
  }
  nav a:hover,
  nav button:hover,
  nav a[aria-current],
  .button:hover {
    text-decoration: underline;
    text-decoration-color: var(--highlight);
    text-decoration-thickness: 2px;
    text-underline-offset: 6px;
  }
  .events {
    position: relative;
  }
  .events button {
    gap: 0.46em;
  }
  .events button[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }
  #tournaments {
    position: absolute;
    top: calc(100% + 16px);
    left: -18px;
    background: var(--paper);
    color: var(--ink);
    border: var(--edge);
    padding: 6px 0;
    width: max-content;
  }
  #tournaments a {
    display: block;
    padding: 11px 18px;
  }
  #tournaments a:hover {
    background: var(--tint);
    text-decoration: none;
  }
  .button.outline {
    margin-left: auto;
    padding: 12px 0;
    font-size: clamp(15px, 1.23vw, 18px);
    background: none;
    border: 0;
    color: inherit;
  }
  .button svg {
    color: var(--highlight);
  }
  .toggle {
    display: none;
  }
  header :focus-visible {
    outline-color: var(--accent);
  }
  @media (max-width: 1090px) {
    .wrap {
      gap: 20px;
      height: 72px;
    }
    .brand img {
      height: 48px;
    }
    nav {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      width: 100%;
      color: var(--ink);
      background: var(--paper);
      border-bottom: var(--edge);
      padding: 10px var(--gutter) 18px;
      max-height: calc(100dvh - 80px);
      overflow: auto;
    }
    nav.mobile {
      display: block;
    }
    nav > a,
    .events button {
      display: flex;
      padding: 12px 0;
      font-size: 18px;
      width: 100%;
      border-bottom: 1px solid var(--line);
    }
    nav > a:last-child {
      border: 0;
    }
    .events button {
      justify-content: space-between;
    }
    #tournaments {
      position: static;
      width: auto;
      border: 0;
      padding: 5px 0;
      background: var(--tint);
    }
    .toggle {
      display: grid;
      place-items: center;
      height: 44px;
      width: 44px;
      margin-right: -10px;
    }
  }
  @media (max-width: 600px) {
    .wrap {
      height: 66px;
    }
    .brand img {
      height: 45px;
    }
  }
</style>
