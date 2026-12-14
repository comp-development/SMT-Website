<script>
  import { enhance } from '$app/forms'
  let dialog
  let pending = false
  let message = ''
  let subscribed = false
  export function open() {
    if (!pending) {
      message = ''
      subscribed = false
    }
    dialog.showModal()
  }
  function submit() {
    pending = true
    message = ''
    return ({ result }) => {
      pending = false
      subscribed = result.type === 'success' && result.data?.success
      if (!subscribed)
        message =
          'Your signup did not go through. Please try again or email us.'
    }
  }
</script>

<dialog class="dialog" bind:this={dialog} aria-labelledby="newsletter-title">
  <button class="dismiss" aria-label="Close" on:click={() => dialog.close()}
    >×</button
  >
  <h2 id="newsletter-title">
    {subscribed ? 'You’re subscribed' : 'SMT mailing list'}
  </h2>
  {#if subscribed}
    <p>We’ll email you when dates and registration open.</p>
    <button class="button" on:click={() => dialog.close()}>Done</button>
  {:else}
    <p>
      Sign up for tournament date announcements, registration openings, and
      deadline reminders.
    </p>
    <form action="/?/subscribe" method="post" use:enhance={submit}>
      <label
        >First name<input
          name="firstName"
          autocomplete="given-name"
          required
          maxlength="100"
        /></label
      >
      <label
        >Last name<input
          name="lastName"
          autocomplete="family-name"
          required
          maxlength="100"
        /></label
      >
      <label
        >Email address<input
          name="email"
          type="email"
          autocomplete="email"
          required
          maxlength="254"
        /></label
      >
      <label
        >Student grade<select name="grade" required>
          <option value="">Choose a grade</option>
          {#each Array(12) as _, i}<option value={i + 1}>{i + 1}</option>{/each}
          <option value="13+">Not applicable</option>
        </select></label
      >
      <input hidden name="website" tabindex="-1" autocomplete="off" />
      {#if message}<div role="alert">
          {message}
          <a href="mailto:info@StanfordMathTournament.org">Contact SMT</a>
        </div>{/if}
      <button class="button" disabled={pending}
        >{pending ? 'Subscribing…' : 'Subscribe'}</button
      >
    </form>
  {/if}
</dialog>

<style>
  h2 {
    font-size: 36px;
    padding-right: 24px;
  }
  p {
    margin: 16px 0;
  }
  form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
  }
  form > * {
    grid-column: 1/-1;
  }
  label {
    font-weight: 700;
    font-size: 15px;
    min-width: 0;
  }
  label:nth-child(-n + 2) {
    grid-column: auto;
  }
  input,
  select {
    width: 100%;
    font: 500 16px DM;
    border: 1.5px solid var(--ink);
    background: white;
    color: var(--ink);
    padding: 12px;
    margin-top: 4px;
    border-radius: 10px;
  }
  .button {
    margin-top: 10px;
  }
</style>
