import { redirect } from '@sveltejs/kit'

export function load({ url }) {
  redirect(308, '/competitions/archive/smt-2025-online' + url.search)
}
