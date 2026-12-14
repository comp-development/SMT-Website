<script>
  import Arrow from './Arrow.svelte'
  export let resources
</script>

<div class="resources">
  {#each resources as [label, url, description], i}
    <a href={url} rel="noreferrer" target="_blank">
      <span class="number">{String(i + 1).padStart(2, '0')}</span>
      <div>
        <h2>{label}</h2>
        {#if description}<p>{description}</p>{/if}
      </div>
      <span class="open"><Arrow diagonal /></span>
    </a>
  {/each}
</div>

<style>
  .resources {
    border-bottom: var(--edge);
  }
  a {
    display: flex;
    align-items: center;
    gap: 4%;
    padding: clamp(18px, 2.5vw, 36px) 10px;
    border-top: var(--edge);
    text-decoration: none;
  }
  a:hover .open {
    background: var(--accent);
    transform: rotate(12deg);
  }
  .number {
    font: normal clamp(26px, 3vw, 44px) Hand;
    transform: rotate(-10deg);
  }
  h2 {
    font-size: clamp(25px, 2.65vw, 38px);
  }
  p {
    margin-top: 8px;
    color: var(--copy);
    max-width: 66ch;
  }
  .open {
    display: grid;
    place-items: center;
    flex: none;
    width: 48px;
    height: 48px;
    border: var(--edge);
    border-radius: 50%;
    margin-left: auto;
    background: var(--tint);
  }
  @media (max-width: 600px) {
    .number {
      display: none;
    }
    .open {
      width: 38px;
      height: 38px;
    }
    a {
      align-items: flex-start;
      padding-inline: 0;
    }
    p {
      font-size: 15px;
    }
  }
</style>
