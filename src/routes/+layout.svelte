<script>
  import '../app.css'
  import Header from '$lib/header/Header.svelte'
  import Newsletter from '$lib/components/Newsletter.svelte'
  import SocialHead from '$lib/components/SocialHead.svelte'
  import { current, mini } from '$lib/editions'
  let newsletter
  function subscribe() {
    newsletter.open()
  }
</script>

<SocialHead />
<div
  class="site"
  style:--ink={current.ink}
  style:--paper={current.paper}
  style:--highlight={current.highlight}
  style:--accent={current.accent}
  style:--tint={current.tint}
>
  <a class="skip button" href="#main">Skip to content</a>
  <Header {subscribe} />
  <main id="main"><slot /></main>
  <footer>
    <div class="wrap">
      <div class="identity">
        <a href="/"
          ><img
            src="/SMT White.png"
            width="62"
            height="62"
            alt="SMT logo"
          />Stanford Math<br />Tournament</a
        >
        <button class="button" on:click={subscribe}>Mailing list</button>
      </div>
      <div>
        <h2>Tournaments</h2>
        <a href={current.campus}>SMT at Stanford</a><a href={current.online}
          >SMT Online</a
        ><a href={mini.url}>Mini Math Meet</a><a
          href="/past-tests/problems#events">Tournament archive</a
        >
      </div>
      <div>
        <h2>Resources</h2>
        <a href="/past-tests/problems">Past problems</a><a
          href="/past-tests/results">Results</a
        ><a href="/rules">Rules</a><a href="/puzzlehunt">Puzzlehunt</a>
      </div>
      <div class="community">
        <h2>Community</h2>
        <a href="/our-team">Our team</a><a href="/partners">Partners</a><a
          href="/photos"
          data-sveltekit-reload>Photos</a
        ><a href="https://www.instagram.com/StanfordMathTournament/"
          >Instagram</a
        ><a href="https://www.facebook.com/StanfordMathTournament">Facebook</a>
      </div>
    </div>
    <div class="wrap contact">
      <a href="mailto:info@StanfordMathTournament.org"
        >info@StanfordMathTournament.org</a
      >
    </div>
  </footer>
  <Newsletter bind:this={newsletter} />
</div>

<style>
  .skip {
    position: absolute;
    z-index: 10;
    top: -120px;
    left: 15px;
  }
  .skip:focus {
    top: 10px;
  }
  footer {
    background: var(--ink);
    color: var(--paper);
    padding: 54px 0 28px;
    font-size: 16px;
  }
  footer .wrap {
    display: grid;
    grid-template-columns: 1.45fr 1fr 0.9fr 0.8fr;
    gap: 32px;
  }
  footer h2 {
    font-size: 22px;
    color: var(--tint);
    margin-bottom: 16px;
  }
  footer a {
    display: block;
    width: fit-content;
    text-decoration: none;
    margin: 6px 0;
  }
  footer a:hover {
    text-decoration: underline;
  }
  .identity a {
    display: flex;
    align-items: center;
    gap: 12px;
    font: 800 26px/1 var(--serif);
    letter-spacing: -0.04em;
  }
  .identity button {
    background: none;
    color: var(--paper);
    padding: 6px 0;
    border: 0;
    border-bottom: 1px solid;
    border-radius: 0;
    margin-top: 15px;
    font-size: 16px;
  }
  footer .contact {
    display: block;
    border-top: 1px solid #fff5;
    padding-top: 16px;
    margin-top: 32px;
    overflow-wrap: anywhere;
  }
  @media (max-width: 900px) {
    footer .wrap {
      grid-template-columns: 1fr 1fr 1fr;
    }
    .identity {
      grid-column: 1/-1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .identity button {
      margin: 0;
    }
  }
  @media (max-width: 600px) {
    footer .wrap {
      grid-template-columns: 1fr 1fr;
      gap: 26px 14px;
    }
    footer {
      font-size: 14px;
      padding-top: 32px;
    }
    .community {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: 1fr 1fr;
      column-gap: 14px;
    }
    .community h2 {
      grid-column: 1/-1;
    }
    .community a {
      margin: 3px 0;
    }
    .identity a {
      font-size: clamp(18px, 5.4vw, 22px);
    }
    .identity img {
      width: 44px;
    }
    .identity button {
      font-size: 14px;
      padding: 11px 0;
    }
    footer h2 {
      font-size: 19px;
      margin-bottom: 10px;
    }
  }
</style>
