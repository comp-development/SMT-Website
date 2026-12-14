// The public archive only includes officially released rounds.
const early = [
  'Team',
  'Algebra',
  'Calculus',
  'Advanced',
  'Geometry',
  'General',
  'Power',
]
const standard = [
  'Team',
  'Algebra',
  'Calculus',
  'Discrete',
  'Geometry',
  'General',
  'Power',
]
const full = [...standard, 'Guts']
export const tests = {
  SMT: {
    2011: early,
    2012: early,
    2013: early,
    2014: early,
    2018: standard.filter((round) => round !== 'Power'),
    2019: standard,
    2020: standard,
    2021: [
      'Team',
      'Algebra',
      'Combo',
      'NT',
      'Geometry',
      'General',
      'Guts',
      'Power',
    ],
    2022: full,
    2023: full,
    2024: full,
    2025: [...full, 'Integration Bee', 'Integration Bee Qualification'],
  },
  ASMT: { 2015: early, 2016: full.filter((round) => round !== 'Team') },
  SM3: { 2025: ['Treelay', 'Origami', 'Construction', 'Puzzlehunt'] },
}

export const archives = [
  {
    year: 2026,
    links: [
      ['SMT at Stanford', 'smt-2026'],
      ['SMT Online', 'smt-2026-online'],
      ['SM3', 'sm3-2026'],
    ],
  },
  {
    year: 2025,
    links: [
      ['SMT at Stanford', 'archive/smt-2025'],
      ['SMT Online', 'archive/smt-2025-online'],
      ['SM3', 'archive/sm3-2025'],
    ],
  },
  {
    year: 2024,
    links: [
      ['SMT at Stanford', 'archive/smt-2024'],
      ['SMT Online', 'archive/smt-2024-online'],
    ],
  },
]

export function paperLink(tournament, year, round, kind, tiebreaker) {
  const file = round.toLowerCase().replaceAll(' ', '')
  const extension = ['puzzlehunt', 'origami'].includes(file) ? 'html' : 'pdf'
  return `/pdfs/${tournament.toLowerCase()}${year}/${file}${
    tiebreaker ? '-tiebreaker' : ''
  }-${kind}.${extension}`
}
