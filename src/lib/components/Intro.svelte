<script>
  export let title
  export let intro = ''
  export let image = ''
  export let alt = ''
  export let fullWidth = false
</script>

<div class="intro">
  <div class="heading">
    <h1>{title}</h1>
    {#if image}<img src={image} {alt} />{/if}
  </div>
  {#if intro}<p class="lead" class:fullWidth>{intro}</p>{/if}
  <slot />
</div>

<style>
  .intro {
    padding: clamp(30px, 4.2vw, 64px) 0 clamp(22px, 2.6vw, 40px);
    position: relative;
  }
  .heading {
    display: flex;
    align-items: center;
    gap: clamp(12px, 2.2vw, 32px);
  }
  h1 {
    font-size: clamp(44px, 5.4vw, 82px);
    line-height: 1;
  }
  .lead {
    font-size: clamp(17px, 1.4vw, 21px);
    line-height: 1.45;
    max-width: 64ch;
    color: var(--copy);
    margin-top: 14px;
    text-wrap: pretty;
  }
  .fullWidth {
    max-width: none;
  }
  img {
    width: clamp(52px, 6vw, 95px);
    transform: rotate(7deg);
    mix-blend-mode: multiply;
  }
  @media (max-width: 740px) {
    h1 {
      font-size: clamp(36px, 9.8vw, 54px);
    }
    img {
      width: 12vw;
      flex-shrink: 0;
    }
    .lead {
      font-size: 16px;
      margin-top: 12px;
    }
  }
</style>
