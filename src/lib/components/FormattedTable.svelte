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
  // On narrow screens, keep every activity next to its time and audience.
  function activities(row, headers) {
    const all = new Set(row.slice(2))
    if (all.size === 1) return [['', row[2]]]
    return [...new Set(headers.slice(2))].map((audience) => {
      const choices = row.filter((_, i) => headers[i] === audience)
      return [audience, [...new Set(choices)].join(' · ')]
    })
  }
  $: [headers, ...entries] = data
  $: schedule = headers[0] === 'Event'
  $: registration = headers[0] === 'Step'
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

<div class="agenda" role="region" aria-label={label}>
  {#if schedule}
    {#each entries as row, i}
      {#if row[0] !== data[i][0]}
        <div class="session">
          {@html row[0].replace('Social<br>Events', 'Social Events')}
        </div>
      {/if}
      <div class="slot">
        <div class="time">
          {row[1]}{#if headers[1].includes('PDT') && row[1].includes(':')}
            PDT{/if}
        </div>
        <div>
          {#each activities(row, headers) as [audience, activity]}
            <div class="activity">
              {#if audience}<strong>{audience}</strong>{/if}{@html activity}
            </div>
          {/each}
        </div>
      </div>
    {/each}
  {:else if registration}
    {#each headers.slice(1) as audience, column}
      <div class="session">{audience}</div>
      <ol>
        {#each entries as step}
          <li>{@html step[column + 1]}</li>
        {/each}
      </ol>
    {/each}
  {:else}
    {#each entries as [group, name, summary, questions, duration, weight], i}
      {#if group !== data[i][0]}
        <div class="session">
          <strong>{group}</strong> · {weight} of team score
        </div>
      {/if}
      <div class="round">
        {#if name !== group}<strong>{name}</strong>{/if}
        <div>{@html summary.replaceAll('&nbsp|&nbsp', ' · ')}</div>
        <dl>
          <div>
            <dt>Questions</dt>
            <dd>{@html questions}</dd>
          </div>
          <div>
            <dt>Duration</dt>
            <dd>{duration.replace("'", ' min')}</dd>
          </div>
        </dl>
      </div>
    {/each}
  {/if}
</div>

<style>
  .agenda {
    display: none;
  }
  @media (max-width: 740px) {
    .scroll {
      display: none;
    }
    .agenda {
      display: block;
      border: var(--edge);
      border-radius: 15px;
      overflow: hidden;
      font-size: 16px;
    }
    .session {
      padding: 16px;
      background: var(--ink);
      color: var(--paper);
    }
    .round {
      padding: 16px;
    }
    .round + .round {
      border-top: 1px solid var(--line);
    }
    .round strong,
    .session strong {
      font: 800 21px/1.1 var(--serif);
    }
    .round dl {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin: 12px 0 0;
    }
    .round dt {
      font-weight: 700;
    }
    .round dd {
      margin: 0;
    }
    ol {
      padding: 0 16px 0 36px;
    }
    .session :global(font) {
      font: 800 22px/1.1 var(--serif) !important;
      letter-spacing: -0.02em;
    }
    .session :global(i) {
      font-size: 15px !important;
    }
    .slot {
      display: grid;
      grid-template-columns: 30% 1fr;
      gap: 12px;
      line-height: 1.4;
      padding: 16px 14px;
    }
    .slot + .slot {
      border-top: 1px solid var(--line);
    }
    .time {
      font-weight: 700;
      color: var(--ink);
    }
    .activity strong {
      display: block;
      font-size: 14px;
      color: var(--ink);
      margin-bottom: 3px;
    }
    .activity + .activity {
      margin-top: 10px;
    }
  }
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
