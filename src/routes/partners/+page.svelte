<script>
  import Intro from '$lib/components/Intro.svelte'
  import sponsorTiers from '$lib/sponsorTiers'
</script>

<svelte:head><title>Partners · SMT</title></svelte:head>
<div class="wrap page">
  <Intro
    title="Partners"
    intro="Meet the sponsors and partner organizations who help Stanford students bring SMT to competitors around the world."
  />
  {#each sponsorTiers as tier}
    <section>
      <h2>{tier.name}</h2>
      <div class="logos">
        {#each tier.sponsors as sponsor}
          <a class="sheet" href={sponsor.link} target="_blank" rel="noreferrer">
            <img src={'/' + sponsor.url} alt={sponsor.alt} />
          </a>
        {/each}
      </div>
    </section>
  {/each}
  <div class="notes">
    <p>
      The original SMT website grew out of the <a
        href="https://mustangmath.com/">Mustang Math</a
      > website. Mustang Math is a 501(c)(3) nonprofit where high school and college
      volunteers help middle schoolers around the world solve problems together.
    </p>
    <p>
      We’ve worked for years with our friends at the <a
        href="https://bmt.berkeley.edu">Berkeley Math Tournament</a
      >. Their college students organize annual tournaments for high school and
      middle school students.
    </p>
  </div>
</div>

<style>
  section + section {
    margin-top: 56px;
  }
  .logos,
  .notes {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-top: 24px;
  }
  .sheet {
    background: white;
    display: grid;
    place-items: center;
    aspect-ratio: 1.68;
    padding: 10%;
  }
  img {
    max-height: 110px;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .sheet:hover {
    transform: translateY(-4px);
  }
  .notes {
    margin-top: 45px;
    grid-template-columns: 1fr 1fr;
    gap: 6%;
    color: var(--copy);
  }
  @media (max-width: 780px) {
    .logos {
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }
    .notes {
      grid-template-columns: 1fr;
      gap: 22px;
    }
    .sheet {
      aspect-ratio: 1.25;
    }
    img {
      max-height: 85px;
    }
  }
</style>
