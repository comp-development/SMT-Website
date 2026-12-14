<script>
  import { tests, archives } from '$lib/archive'
  import { current, editions } from '$lib/editions'
  import Arrow from './Arrow.svelte'
  import Intro from './Intro.svelte'
  const descriptions = {
    SMT: 'Our annual high school math tournament.',
    ASMT: 'In 2015 and 2016, AlphaStar Academy sponsored SMT off campus.',
    SM3: 'The Stanford Mini Math Meet began in 2025 for middle school students.',
  }
</script>

<svelte:head><title>Past problems and solutions · SMT</title></svelte:head>
<div class="wrap page">
  <Intro
    title="Past problems"
    image={current.sticker}
    intro="Problems, solutions and tiebreakers by tournament and year. Cite the tournament, year, round and problem number when reusing a problem."
  >
    <div class="actions">
      <a href="#events" class="text-link">Past tournaments ↓</a><a
        href="/past-tests/results"
        class="text-link">Results <Arrow /></a
      >
    </div>
  </Intro>
  {#each Object.entries(tests) as [name, years]}
    <section class="collection">
      <div>
        <h2>{name}</h2>
        <p>{descriptions[name]}</p>
      </div>
      <div class="years">
        {#each Object.keys(years).reverse() as year}
          <a
            href={'/past-tests/' + name + '/' + year}
            aria-label={name + ' ' + year}>{year} <Arrow diagonal /></a
          >
        {/each}
      </div>
    </section>
  {/each}
  <section id="events">
    <h2>Past tournaments</h2>
    <p>
      Schedules, activities, rules and registration details from past years.
    </p>
    {#each archives as archive}
      <div class="edition">
        <h3>{archive.year}</h3>
        <div class="actions">
          {#each archive.links as [label, slug]}
            <a class="text-link" href={'/competitions/' + slug}
              >{label}<Arrow /></a
            >
          {/each}
        </div>
        {#if editions.SMT[archive.year]}
          <img
            src={editions.SMT[archive.year].poster}
            alt={editions.SMT[archive.year].alt}
          />
        {:else if editions.SM3[archive.year]}
          <img
            src={editions.SM3[archive.year].crest}
            alt="SM3 {archive.year}"
          />
        {/if}
      </div>
    {/each}
  </section>
</div>

<style>
  .actions {
    margin-top: 22px;
  }
  .collection {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 28px;
    padding-block: clamp(24px, 2.8vw, 40px);
    border-top: var(--edge);
    align-items: start;
  }
  .collection h2 {
    font-size: 40px;
  }
  p {
    margin-top: 10px;
    color: var(--copy);
  }
  .years {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
    gap: 8px 18px;
  }
  .years a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    border-bottom: 1px solid var(--line);
    padding: 10px 0;
    font-size: 19px;
    font-weight: 700;
    text-decoration: none;
  }
  .years a:hover {
    border-color: currentColor;
    background: var(--tint);
  }
  #events {
    padding-top: 55px;
  }
  #events p {
    margin-bottom: 34px;
  }
  .edition {
    display: flex;
    gap: 6%;
    align-items: center;
    min-height: 100px;
    border-top: 1px solid var(--line);
    padding: 18px 0;
  }
  .edition img {
    width: 78px;
    margin-left: auto;
    mix-blend-mode: multiply;
    transform: rotate(8deg);
  }
  .edition .actions {
    margin-top: 0;
  }
  @media (max-width: 820px) {
    .collection {
      grid-template-columns: 1fr;
      gap: 20px;
    }
    .edition {
      align-items: start;
    }
    .edition .actions {
      display: grid;
      gap: 12px;
    }
    .edition a {
      justify-content: start;
    }
    .edition img {
      width: 54px;
    }
    .years {
      grid-template-columns: repeat(auto-fill, minmax(85px, 1fr));
      gap: 8px;
    }
    .years a {
      font-size: 16px;
      padding: 11px 2px;
    }
  }
</style>
