import adapter from '@sveltejs/adapter-vercel'

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    // Prerendered pages have no incoming request to supply the share URL.
    prerender: {
      origin:
        process.env.VERCEL_ENV === 'production'
          ? 'https://www.stanfordmathtournament.org'
          : 'https://v2.stanfordmathtournament.org',
    },
    // See https://svelte.dev/docs/kit/adapter-vercel for more information about adapter options.
    adapter: adapter({
      runtime: 'nodejs22.x',
    }),
  },
}

export default config
