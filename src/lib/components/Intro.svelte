<script>
  import { current } from '$lib/editions'
  export let title
  export let intro = ''
  export let image = current.leaf
  export let alt = ''
  export let label = ''
</script>

<div class="intro">
  <div>
    {#if label}<p class="eyebrow">{label}</p>{/if}
    <h1>{title}</h1>
    {#if intro}<p class="lead">{intro}</p>{/if}
    <slot />
  </div>
  {#if image}<img src={image} {alt} />{/if}
</div>

<style>
  .intro {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding: clamp(42px, 5vw, 76px) 0;
  }
  .eyebrow {
    margin-bottom: 14px;
  }
  .lead {
    font-size: clamp(17px, 1.55vw, 22px);
    line-height: 1.48;
    max-width: 59ch;
    color: var(--copy);
    margin-top: 18px;
    text-wrap: pretty;
  }
  img {
    width: clamp(108px, 13vw, 170px);
    height: auto;
    transform: rotate(7deg);
    mix-blend-mode: multiply;
    margin-right: 3%;
  }
  @media (max-width: 740px) {
    .intro {
      position: relative;
      display: block;
    }
    .intro img {
      width: 56px;
      position: absolute;
      right: 0;
      top: 34px;
      margin: 0;
    }
    .intro h1 {
      font-size: clamp(31px, 9vw, 54px);
      overflow-wrap: anywhere;
      margin-right: 62px;
    }
    .eyebrow {
      margin-right: 67px;
    }
  }
</style>
