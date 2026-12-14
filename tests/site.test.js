import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { archives, tests, paperLink } from '../src/lib/archive.js'
import { current, mini, results } from '../src/lib/editions.js'
import { load } from '../src/routes/past-tests/[tournament]/[year]/+page.js'

test('every published round links to both problems and solutions', () => {
  for (const [tournament, years] of Object.entries(tests)) {
    for (const [year, rounds] of Object.entries(years)) {
      const data = load({ params: { tournament, year } })
      assert.deepEqual(data.rounds, rounds)
      for (const [i, group] of [rounds, data.tiebreakers].entries()) {
        for (const round of group) {
          for (const kind of ['problems', 'solutions']) {
            const url = paperLink(tournament, year, round, kind, i)
            assert.ok(existsSync('static' + url), url)
          }
        }
      }
    }
  }
})
test('unknown tournaments and unsupported years are 404s', () => {
  for (const [tournament, year] of [
    ['SMT', '2017'],
    ['SMT', '2025x'],
    ['Unknown', '2020'],
    ['constructor', 'name'],
  ]) {
    assert.throws(() => load({ params: { tournament, year } }), { status: 404 })
  }
})
test('current and archived events have guides and published assets', () => {
  for (const path of [
    current.campus,
    current.online,
    mini.url,
    ...archives.flatMap((a) =>
      a.links.map(([, slug]) => '/competitions/' + slug)
    ),
  ]) {
    assert.ok(existsSync('src/routes' + path + '/+page.svelte'), path)
  }
  for (const path of [
    current.poster,
    current.track,
    current.sticker,
    current.leaf,
    current.frame,
    mini.crest,
    mini.fossil,
    ...results.map(([, url]) => url).filter((url) => url.startsWith('/')),
  ]) {
    assert.ok(existsSync('static' + path), path)
  }
})
test('all listed team photos are available', () => {
  const team = JSON.parse(
    readFileSync('src/lib/Members_' + current.year + '.json', 'utf8')
  )
  for (const person of team) {
    for (const photo of [person.pic1path, person.pic2path].filter(Boolean)) {
      assert.ok(existsSync('static/' + photo), photo)
    }
  }
})
