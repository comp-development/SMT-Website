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
<header class="wrap">
  <a href="/" class="brand display" aria-label="Stanford Math Tournament home"
    ><img src="/SMT Color.png" alt="SMT logo" width="55" height="55" />SMT</a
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
    >Get updates</button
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
</header>

<style>
  header,
  nav,
  .brand,
  .events button {
    display: flex;
    align-items: center;
  }
  header {
    position: relative;
    z-index: 5;
    justify-content: space-between;
    height: clamp(78px, 7.2vw, 106px);
    border-bottom: var(--edge);
  }
  a {
    text-decoration: none;
  }
  .brand {
    font-size: clamp(36px, 3.5vw, 52px);
    gap: 0.12em;
    letter-spacing: -0.06em;
  }
  .brand img {
    width: 1.16em;
  }
  nav {
    gap: clamp(16px, 2vw, 32px);
    font-size: clamp(15px, 1.23vw, 18px);
    font-weight: 700;
  }
  nav a:hover,
  nav button:hover,
  nav a[aria-current] {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 5px;
  }
  .events {
    position: relative;
  }
  .events button {
    gap: 0.5em;
  }
  .events button[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }
  #tournaments {
    position: absolute;
    top: calc(100% + 14px);
    left: -20px;
    background: var(--paper);
    box-shadow: 0 4px var(--ink);
    border: var(--edge);
    border-radius: 16px;
    padding: 10px;
    width: max-content;
  }
  #tournaments a {
    display: block;
    padding: 10px 15px;
    border-radius: 8px;
  }
  #tournaments a:hover {
    background: var(--tint);
    text-decoration: none;
  }
  .button {
    padding: 0.66em 1.14em;
  }
  .toggle {
    display: none;
  }
  @media (max-width: 1090px) {
    nav {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      width: 100%;
      background: var(--paper);
      border: var(--edge);
      border-radius: 0 0 18px 18px;
      padding: 12px 24px 16px;
      box-shadow: 0 4px var(--ink);
      max-height: calc(100dvh - 90px);
      overflow: auto;
    }
    nav.mobile {
      display: block;
    }
    nav a,
    .events button {
      display: flex;
      padding: 11px 0;
      font-size: 17px;
      width: 100%;
    }
    .events button {
      justify-content: space-between;
    }
    #tournaments {
      position: static;
      width: auto;
      background: var(--tint);
      border: none;
      box-shadow: none;
      padding: 5px;
    }
    .button {
      margin-left: auto;
    }
    .toggle {
      display: grid;
      place-items: center;
      height: 44px;
      width: 44px;
      margin-right: -10px;
      margin-left: 10px;
    }
  }
  @media (max-width: 600px) {
    header {
      height: 70px;
    }
    .brand {
      font-size: 31px;
    }
    .button {
      font-size: 14px;
      padding: 0.68em 1em;
    }
    .button svg {
      display: none;
    }
  }
</style>
