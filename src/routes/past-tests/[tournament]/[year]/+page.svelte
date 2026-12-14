<script>
  import { paperLink } from '$lib/archive'
  import { results } from '$lib/editions'
  import Intro from '$lib/components/Intro.svelte'
  import Arrow from '$lib/components/Arrow.svelte'
  export let data
  $: ({ tournament, year, rounds, tiebreakers } = data)
  $: links = results.filter(([name]) =>
    name.startsWith(tournament + ' ' + year)
  )
</script>

<svelte:head><title>{tournament} {year} · Past problems</title></svelte:head>
<div class="wrap page">
  <Intro title="{tournament} {year}" label="Past problems">
    <a href="/past-tests/problems" class="text-link">← All years</a>
  </Intro>
  <div class="tables">
    {#each [rounds, tiebreakers] as group, index}
      {#if group.length}
        <section>
          <h2>{index ? 'Tiebreakers' : 'Tests'}</h2>
          {#each group as round}
            <div class="round">
              <h3>{round}</h3>
              {#each ['Problems', 'Solutions'] as kind}
                <a
                  aria-label={round + (index ? ' tiebreaker ' : ' ') + kind}
                  href={paperLink(
                    tournament,
                    year,
                    round,
                    kind.toLowerCase(),
                    index
                  )}
                  target="_blank"
                  rel="noreferrer">{kind} <Arrow diagonal /></a
                >
              {/each}
            </div>
          {/each}
          {#if index === 0 && (year === '2018' || year === '2020')}
            <p>
              The {year === '2018' ? 'Power' : 'Guts'} round materials are unavailable
              for {year}.
            </p>
          {/if}
        </section>
      {/if}
    {/each}
  </div>
  {#if links.length}
    <div class="band actions">
      <h2>Results</h2>
      {#each links as [name, url]}<a class="text-link" href={url}
          >{name} results <Arrow diagonal /></a
        >{/each}
    </div>
  {/if}
</div>

<style>
  .text-link {
    margin-top: 16px;
  }
  .tables {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 470px), 1fr));
    gap: 42px;
  }
  section {
    min-width: 0;
  }
  h2 {
    font-size: clamp(32px, 3vw, 44px);
    margin-bottom: 22px;
  }
  .round {
    display: flex;
    gap: 20px;
    align-items: center;
    border-top: 1px solid var(--line);
    padding: 17px 0;
  }
  h3 {
    font-size: 23px;
    flex: 1;
  }
  a {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-weight: 700;
  }
  p {
    margin-top: 15px;
  }
  .band {
    border-radius: 18px;
    padding: 30px;
    margin-top: 48px;
  }
  .band h2,
  .band a {
    margin: 0;
  }
  @media (max-width: 550px) {
    .round {
      flex-wrap: wrap;
      gap: 10px 24px;
    }
    .round h3 {
      flex: 0 0 100%;
    }
    .band h2 {
      width: 100%;
    }
  }
</style>
