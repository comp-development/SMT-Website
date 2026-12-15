import { sveltekit } from '@sveltejs/kit/vite'
import {
  defaultClientConditions,
  defaultServerConditions,
  defaultServerMainFields,
  defineConfig,
} from 'vite'

/**
 * Compatibility shim for @sveltejs/vite-plugin-svelte v3 (Svelte 4) on Vite 6:
 * preserves `?inline` on virtual Svelte style modules so SvelteKit dev SSR can
 * inline component styles without stripping the query parameter.
 * @type {import('vite').Plugin}
 */
const svelte4Vite6InlineStyleCompat = {
  name: 'svelte4-vite6-inline-style-compat',
  enforce: 'pre',
  async resolveId(id, importer, options) {
    const queryIndex = id.indexOf('?')
    if (queryIndex === -1) return null
    const query = id.slice(queryIndex + 1)
    const params = new URLSearchParams(query)
    if (
      params.has('svelte') &&
      params.get('type') === 'style' &&
      params.has('inline')
    ) {
      const resolved = await this.resolve(id.slice(0, queryIndex), importer, {
        ...options,
        skipSelf: true,
      })
      return resolved ? `${resolved.id}?${query}` : null
    }
    return null
  },
}

export default defineConfig({
  plugins: [svelte4Vite6InlineStyleCompat, sveltekit()],
  // @sveltejs/vite-plugin-svelte v3 sets `resolve.conditions: ['svelte']`,
  // which in Vite 6 replaces the default client/server conditions instead of
  // extending them (causing `svelte` to resolve to its SSR runtime in the browser).
  resolve: {
    conditions: [...defaultClientConditions],
  },
  ssr: {
    resolve: {
      conditions: [...defaultServerConditions, 'svelte'],
      mainFields: ['svelte', ...defaultServerMainFields],
    },
  },
})
