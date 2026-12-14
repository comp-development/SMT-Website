// Keep past event artwork attached to its edition when next year's poster arrives.
const smt2027 = {
  year: 2027,
  campus: '/competitions/smt-2027',
  online: '/competitions/smt-2027-online',
  poster: '/editions/smt-2027/poster-color.webp',
  alt: 'Stanford Math Tournament dinosaur poster',
  track: '/editions/smt-2027/track.webp',
  sticker: '/editions/smt-2027/trilobe.webp',
  leaf: '/editions/smt-2027/leaf.webp',
  frame: '/editions/smt-2027/border.webp',
  ink: '#630f2c',
  paper: '#fff9ec',
  highlight: '#ffadbc',
  accent: '#ffc752',
  tint: '#ffdbdc',
}

const sm32026 = {
  year: 2026,
  url: '/competitions/sm3-2026',
  crest: '/editions/sm3-2026/crest.webp',
  fossil: '/editions/sm3-2026/skeleton.webp',
}

export const editions = { SMT: { 2027: smt2027 }, SM3: { 2026: sm32026 } }
export const current = editions.SMT[2027]
export const mini = editions.SM3[2026]

export const results = [
  [
    'SMT 2026',
    'https://docs.google.com/presentation/d/1MyWFwcPpL6R2_XEVaPg0MAiyhG4ChPsIxYtcoq2h8aM/edit?usp=sharing',
  ],
  ['SMT 2023', '/pdfs/smt2023/results.pdf'],
  ['SMT 2023 Online', '/pdfs/smt2023/results-online.pdf'],
  ['SMT 2022', '/pdfs/smt2022/results.pdf'],
  ['SMT 2022 International', '/pdfs/smt2022/international-results.pdf'],
]
