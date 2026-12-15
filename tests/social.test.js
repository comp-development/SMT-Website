import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { tests } from '../src/lib/archive.js'

const cards = JSON.parse(readFileSync('src/lib/social.json', 'utf8'))

function checkImage(path) {
  const png = readFileSync('static' + path)
  assert.equal(png.toString('ascii', 1, 4), 'PNG', path)
  assert.equal(png.readUInt32BE(16), 1200, path)
  assert.equal(png.readUInt32BE(20), 630, path)
}

test('shared archive links identify the tournament and year in their copy', () => {
  const card = cards['/past-tests/[tournament]/[year]']
  for (const text of [card.title, card.description]) {
    assert.ok(text.includes('{tournament}'))
    assert.ok(text.includes('{year}'))
  }
})

test('every page has share text and a 1200 × 630 image', () => {
  const pages = readdirSync('src/routes', { recursive: true }).filter((file) =>
    file.endsWith('+page.svelte')
  )
  for (const file of pages) {
    const id =
      '/' + file.replaceAll('\\', '/').replace(/\/?\+page\.svelte$/, '')
    const card = cards[id]
    assert.ok(card?.title && card.description && card.alt, id)
    if (id === '/past-tests/[tournament]/[year]') {
      for (const [tournament, years] of Object.entries(tests)) {
        for (const year of Object.keys(years)) {
          checkImage(
            card.image
              .replace('{tournament}', tournament)
              .replace('{year}', year)
          )
        }
      }
    } else {
      checkImage(card.image)
    }
  }
})
