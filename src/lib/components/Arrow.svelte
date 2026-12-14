<script>
  export let diagonal = false
</script>

<svg
  aria-hidden="true"
  viewBox="0 0 20 20"
  width="20"
  height="20"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
>
  <path d={diagonal ? 'M3 17 17 3M4 3H17V16' : 'M2 10H18M11 3 18 10 11 17'} />
</svg>
