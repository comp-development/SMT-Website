<script>
  import Intro from '$lib/components/Intro.svelte'
  import members from '$lib/Members_2027.json'
  import titles from '$lib/Titles.json'

  const roles = {
    org: 'All members',
    td: 'Tournament Development',
    pw: 'Problem Writing',
    t: 'Technology',
    le: 'Leadership Emeritus',
  }
  const priorities = {
    DIRECTOR: 1,
    LEADERSHIP: 2,
    LEADERSHIP_EMERITUS: 3,
    MEMBERS: 5,
  }
  let role = 'org'
  let profile, selected

  function priority(person, tab) {
    const status =
      person.positions[tab] ??
      (tab === 'org'
        ? person.positions.le
        : tab === 'le' && person.positions.org === 'LEADERSHIP_EMERITUS'
        ? 'LEADERSHIP_EMERITUS'
        : undefined)
    return priorities[status]
  }
  function departments(person) {
    return Object.keys(roles)
      .filter((key) => key !== 'org' && person.positions[key])
      .map((key) => roles[key])
      .join(' · ')
  }
  function show(person) {
    selected = person
    profile.showModal()
  }
</script>

<svelte:head><title>Our team · SMT</title></svelte:head>
<div class="wrap page">
  <Intro
    title="The SMT team"
    intro="Meet the Stanford students who write the problems, build the technology and bring our tournaments together."
  />
  <div class="filters" aria-label="Filter team members" role="group">
    {#each Object.entries(roles) as [key, label]}
      <button
        class="button"
        class:outline={key !== role}
        aria-pressed={key === role}
        on:click={() => (role = key)}>{label}</button
      >
    {/each}
  </div>
  {#each titles as group}
    {@const people = members.filter(
      (person) => priority(person, role) === group.priority
    )}
    {#if people.length}
      <section>
        <h2>{group[role]}</h2>
        <div class="people">
          {#each people as person}
            <button
              class="person sheet"
              aria-haspopup="dialog"
              on:click={() => show(person)}
            >
              <img
                loading="lazy"
                src={'/' + person.pic1path}
                alt=""
                width="180"
                height="180"
              />
              <span class="display">{person.displayname}</span>
              <small>{departments(person)}</small>
            </button>
          {/each}
        </div>
      </section>
    {/if}
  {/each}
</div>
<dialog class="dialog" bind:this={profile} aria-labelledby="person-name">
  <button
    class="dismiss"
    aria-label="Close profile"
    on:click={() => profile.close()}>×</button
  >
  {#if selected}
    <img
      src={'/' + (selected.pic2path || selected.pic1path)}
      alt={selected.displayname}
      width="200"
      height="200"
    />
    <h2 id="person-name">{selected.displayname}</h2>
    <strong>{departments(selected)}</strong>
    {#if selected.bio}<p>{selected.bio}</p>{/if}
  {/if}
</dialog>

<style>
  .filters {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }
  .button {
    font-size: 16px;
    padding: 12px 18px;
  }
  section {
    margin-top: 50px;
  }
  h2 {
    font-size: clamp(30px, 3.2vw, 44px);
  }
  .people {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(225px, 1fr));
    gap: 26px 20px;
    margin-top: 24px;
  }
  .person {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 24px 12px;
    transition: transform 0.2s;
  }
  .person:hover,
  .person:focus-visible {
    background: var(--tint);
    transform: rotate(-1.5deg) translateY(-4px);
  }
  img {
    object-fit: cover;
    border-radius: 50%;
    aspect-ratio: 1;
    border: var(--edge);
    background: var(--tint);
  }
  .person img {
    width: 64%;
  }
  .display {
    font-size: 25px;
    margin: 18px 0 8px;
  }
  small {
    font-size: 14px;
    line-height: 1.35;
    color: var(--copy);
  }
  .dialog {
    text-align: center;
  }
  .dialog img {
    width: 160px;
    margin: 0 auto 20px;
  }
  .dialog h2 {
    margin-bottom: 12px;
  }
  .dialog p {
    text-align: left;
    margin-top: 18px;
    overflow-wrap: anywhere;
  }
  @media (max-width: 600px) {
    .people {
      grid-template-columns: 1fr 1fr;
      gap: 17px 12px;
    }
    .button {
      font-size: 14px;
      padding: 10px 13px;
    }
    .filters {
      gap: 7px;
    }
    .person {
      padding: 15px 8px;
    }
    .person img {
      width: 78%;
    }
    .display {
      font-size: 20px;
      overflow-wrap: anywhere;
      max-width: 100%;
    }
    small {
      font-size: 13px;
    }
  }
</style>
