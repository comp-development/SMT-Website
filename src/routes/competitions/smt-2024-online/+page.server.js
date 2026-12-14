import { redirect } from '@sveltejs/kit'

export function load({ url }) {
  redirect(308, '/competitions/archive/smt-2024-online' + url.search)
}
