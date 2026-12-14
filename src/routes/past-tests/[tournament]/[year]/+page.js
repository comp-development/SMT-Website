import { error } from '@sveltejs/kit'
import { tests } from '../../../../lib/archive.js'

export function load({ params }) {
  const { tournament, year } = params
  if (
    !Object.hasOwn(tests, tournament) ||
    !Object.hasOwn(tests[tournament], year)
  ) {
    error(404, 'This tournament is not in the archive.')
  }
  const rounds = tests[tournament][year]
  const tiebreakers =
    year > 2011 && year < 2025
      ? rounds.filter((round) => !['Team', 'Power', 'Guts'].includes(round))
      : []
  return { tournament, year, rounds, tiebreakers }
}
