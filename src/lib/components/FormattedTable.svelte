<script>
  export let data
  export let label
  // Adjacent repeated entries indicate a session shared by multiple tracks or times.
  function merge(rows) {
    const grid = rows.map((row) => row.slice())
    return grid.map((row, y) => {
      const cells = []
      row.forEach((value, x) => {
        if (value === null) return
        let colspan = 1,
          rowspan = 1
        while (x + colspan < row.length && row[x + colspan] === value) colspan++
        while (y > 0 && y + rowspan < grid.length) {
          const next = grid[y + rowspan]
          if (
            next[x + colspan] === value ||
            row.slice(x, x + colspan).some((_, i) => next[x + i] !== value)
          )
            break
          rowspan++
        }
        for (let i = 0; i < rowspan; i++) grid[y + i].fill(null, x, x + colspan)
        cells.push({ value, colspan, rowspan })
      })
      return cells
    })
  }
  $: rows = merge(data)
</script>

<!-- svelte-ignore a11y-no-noninteractive-tabindex (keyboard access to horizontal scrolling) -->
<div class="scroll" tabindex="0" role="region" aria-label={label}>
  <table>
    <thead
      ><tr
        >{#each rows[0] as cell}<th colspan={cell.colspan}>{cell.value}</th
          >{/each}</tr
      ></thead
    >
    <tbody>
      {#each rows.slice(1) as row}
        <tr
          >{#each row as cell}
            <td colspan={cell.colspan} rowspan={cell.rowspan}
              >{@html cell.value}</td
            >
          {/each}</tr
        >
      {/each}
    </tbody>
  </table>
</div>

<style>
  .scroll {
    overflow: auto;
    border: var(--edge);
    border-radius: 16px;
    margin: 18px 0;
  }
  table {
    width: 100%;
    min-width: 660px;
    border-collapse: collapse;
    text-align: center;
    font-size: 15px;
    line-height: 1.35;
    overflow-wrap: normal;
  }
  th,
  td {
    padding: 13px 11px;
  }
  th {
    background: var(--ink);
    color: var(--paper);
  }
  td {
    border: 1px solid var(--line);
  }
  tr:nth-child(even) {
    background: color-mix(in srgb, var(--tint) 32%, transparent);
  }
  td[rowspan]:not([rowspan='1']) {
    background: var(--tint);
  }
  td :global(font) {
    font-size: 1em !important;
    font-weight: 700;
  }
  td :global(i) {
    font-size: 0.95em !important;
  }
</style>
