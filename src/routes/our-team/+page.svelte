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
  let previewed = new Set()

  // Load alternate photos only for members the visitor interacts with.
  function preview(person) {
    if (!previewed.has(person)) previewed = new Set(previewed).add(person)
  }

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
    title="Our team"
    intro="Stanford students who write problems, build our software and organize SMT and SM3."
  />
  <div class="filters" aria-label="Filter by group" role="group">
    {#each Object.entries(roles) as [key, label]}
      <button
        class="filter"
        aria-pressed={key === role}
        on:click={() => (role = key)}>{label}</button
      >
    {/each}
  </div>
  <div class="picker">
    <select bind:value={role} aria-label="Filter by group">
      {#each Object.entries(roles) as [key, label]}
        <option value={key}>{label}</option>
      {/each}
    </select>
    <svg aria-hidden="true" viewBox="0 0 18 10" width="18" height="10">
      <path
        d="M1 1 9 9 17 1"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      />
    </svg>
  </div>
  {#each titles as group}
    {@const people = members.filter(
      (person) => priority(person, role) === group.priority
    )}
    {#if people.length}
      <section>
        <h2>{group[role]}</h2>
        <div class="people">
          {#each people as person (person)}
            <button
              class="person"
              aria-haspopup="dialog"
              on:pointerenter={() => preview(person)}
              on:focus={() => preview(person)}
              on:click={() => show(person)}
            >
              <span class="card" class:flippable={person.bio}>
                <span class="front">
                  <img
                    loading="lazy"
                    src={'/' + person.pic1path}
                    alt=""
                    width="180"
                    height="180"
                  />
                  <span class="display">{person.displayname}</span>
                  <small>{departments(person)}</small>
                </span>
                {#if person.bio}
                  <span class="back" aria-hidden="true">
                    <span class="signature">
                      <span class="portrait">
                        {#if previewed.has(person)}
                          <img
                            src={'/' + (person.pic2path || person.pic1path)}
                            alt=""
                            width="90"
                            height="90"
                          />
                        {/if}
                      </span>
                      <span>{person.displayname}</span>
                    </span>
                    {person.bio}
                  </span>
                {/if}
              </span>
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
    gap: clamp(25px, 3.2vw, 52px);
    border-bottom: 1px solid var(--line);
  }
  .filter {
    padding: 10px 0 14px;
    font-size: clamp(15px, 1.25vw, 19px);
    font-weight: 700;
    position: relative;
  }
  .filter[aria-pressed='true']::after,
  .filter:hover::after {
    content: '';
    height: 5px;
    position: absolute;
    bottom: -2px;
    left: -2px;
    right: -2px;
    background: currentColor;
    clip-path: polygon(1% 37%, 49% 0, 99% 15%, 100% 78%, 42% 89%, 0 100%);
  }
  .filter[aria-pressed='false']:hover::after {
    background: var(--highlight);
  }
  .picker {
    display: none;
  }
  section {
    margin-top: clamp(26px, 3vw, 48px);
  }
  h2 {
    font-size: clamp(30px, 2.8vw, 42px);
  }
  .people {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(205px, 1fr));
    gap: clamp(24px, 2.7vw, 44px) clamp(16px, 2vw, 32px);
    margin-top: clamp(16px, 1.55vw, 24px);
  }
  .person {
    min-width: 0;
    text-align: left;
    perspective: 950px;
    container-type: inline-size;
  }
  .card {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 430ms cubic-bezier(0.25, 0.7, 0.25, 1);
  }
  .front,
  .back {
    grid-area: 1 / 1;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }
  .front {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .back {
    transform: rotateY(180deg);
    background: var(--tint);
    border-radius: 3px;
    padding: 6%;
    font-size: clamp(14px, 6.3cqw, 16px);
    line-height: 1.38;
    overflow-wrap: anywhere;
  }
  .signature {
    display: flex;
    align-items: center;
    font: 800 clamp(18px, 9cqw, 24px) / 1.04 var(--serif);
    letter-spacing: -0.035em;
    gap: 6%;
    margin-bottom: 6%;
  }
  .portrait {
    flex: none;
    width: 35%;
    aspect-ratio: 1;
    transform: rotate(-4deg);
    background: var(--paper);
    padding: 3px;
  }
  .person:focus-visible .flippable {
    transform: rotateY(180deg);
  }
  @media (hover: hover) {
    .person:hover .flippable {
      transform: rotateY(180deg);
    }
  }
  img {
    object-fit: cover;
    aspect-ratio: 1;
    background: var(--tint);
    border-radius: 3px;
  }
  .person img {
    width: 100%;
  }
  .front img {
    margin-bottom: 8px;
  }
  .display {
    font-size: clamp(22px, 1.78vw, 27px);
    overflow-wrap: anywhere;
    max-width: 100%;
    letter-spacing: -0.036em;
  }
  small {
    font-size: 14px;
    line-height: 1.4;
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
  @media (max-width: 930px) {
    .filters {
      display: none;
    }
    .picker {
      position: relative;
      display: flex;
      align-items: center;
      border-block: 1px solid var(--ink);
    }
    select {
      appearance: none;
      width: 100%;
      padding: 12px 32px 12px 0;
      background: none;
      border: none;
      color: inherit;
      font: inherit;
      font-weight: 700;
      cursor: pointer;
    }
    .picker svg {
      position: absolute;
      right: 5px;
      pointer-events: none;
    }
  }
  @media (max-width: 600px) {
    .people {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px 16px;
    }
    .back {
      position: absolute;
      inset: 0;
      overflow: auto;
    }
    .display {
      font-size: clamp(19px, 5.2vw, 23px);
    }
    small {
      font-size: 13px;
    }
    .front img {
      margin-bottom: 5px;
    }
  }
</style>
