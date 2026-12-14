<script>
  import { current } from '$lib/editions'
  import Intro from '$lib/components/Intro.svelte'
  import Arrow from '$lib/components/Arrow.svelte'
</script>

<svelte:head><title>Puzzlehunt · SMT</title></svelte:head>
<div class="wrap page">
  <Intro
    fullWidth
    title="Puzzlehunt"
    image={current.track}
    intro="We run the SMT Puzzlehunt the Friday before SMT, during SM3 and at Stanford Admit Weekend."
  />
  <section>
    <figure><img alt="" src={current.frame} /><span>SMT 2025</span></figure>
    <div>
      <h2>2025 SMT Puzzlehunt</h2>
      <p>
        Play the 2025 hunt on myus. We are building a fuller archive of past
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
    border-top: var(--edge);
    padding: 4% 0;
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
      padding: 24px 0;
    }
    figure span {
      font-size: 10vw;
    }
    figure img {
      width: 100%;
    }
  }
</style>
