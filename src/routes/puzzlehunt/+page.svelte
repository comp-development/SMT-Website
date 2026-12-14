<script>
  import { current } from '$lib/editions'
  import Intro from '$lib/components/Intro.svelte'
  import Arrow from '$lib/components/Arrow.svelte'
</script>

<svelte:head><title>Puzzlehunt · SMT</title></svelte:head>
<div class="wrap page">
  <Intro
    title="Puzzlehunt"
    image={current.track}
    intro="The SMT Puzzlehunt runs on the Friday before SMT, during the Mini Math Meet and at Stanford Admit Weekend."
  />
  <section class="sheet">
    <figure><img alt="" src={current.frame} /><span>SMT 2025</span></figure>
    <div>
      <h2>2025 SMT Puzzlehunt</h2>
      <p>
        Try the 2025 hunt online on myus while we build a fuller archive of past
        puzzles.
      </p>
      <a
        class="button"
        href="https://www.puzzlehuntmy.us/hunt/16-SMT25"
        target="_blank"
        rel="noreferrer">Play the hunt <Arrow diagonal /></a
      >
      <details>
        <summary>Reveal the first answer</summary>
        <p>The answer to the first puzzle is <strong>beach</strong>.</p>
      </details>
    </div>
  </section>
</div>

<style>
  section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6%;
    align-items: center;
    padding: 4%;
  }
  figure {
    position: relative;
    mix-blend-mode: multiply;
  }
  figure span {
    position: absolute;
    inset: 28% 0 auto;
    display: block;
    text-align: center;
    font: normal min(5.7vw, 80px) Hand;
    transform: rotate(-3deg);
  }
  h2 {
    font-size: clamp(32px, 3.5vw, 50px);
  }
  p {
    margin: 18px 0 24px;
  }
  details {
    margin-top: 20px;
  }
  summary {
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  @media (max-width: 780px) {
    section {
      grid-template-columns: 1fr;
      gap: 22px;
      padding: 24px;
    }
    figure span {
      font-size: 10vw;
    }
    figure img {
      width: 100%;
    }
  }
</style>
