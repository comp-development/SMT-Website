import { redirect } from '@sveltejs/kit'

// Only follow legacy links to SMT pages. Never request a caller-supplied tracking URL.
export function load({ url }) {
  const link = url.searchParams.get('link')
  if (!link || !URL.canParse(link, url)) return {}
  const target = new URL(link, url)
  if (
    target.origin === url.origin &&
    target.pathname.replace(/\/+$/, '') !== '/redirect'
  ) {
    redirect(302, target.href)
  }
  if (
    [
      'https://stanfordmathtournament.org',
      'https://www.stanfordmathtournament.org',
    ].includes(target.origin) &&
    target.pathname !== '/redirect'
  ) {
    redirect(302, target.href)
  }
  return {}
}
