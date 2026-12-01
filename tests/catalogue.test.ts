import assert from 'node:assert/strict'
import { test } from 'node:test'
import { books } from '../src/data/books.ts'
import { PAGE_SIZE, parseQuery, queryBooks } from '../src/utils/catalogue.ts'

const run = (params: string) => queryBooks(books, parseQuery(new URLSearchParams(params)))

test('searches titles and authors, ignoring case', () => {
  assert.equal(run('q=SALT+road').items[0]?.id, 'the-salt-road-home')
  assert.equal(run('q=dube').totalItems, 2)
})

test('combines category, author and price filters', () => {
  const result = run('category=romance&author=Lindiwe+Dube&max=230')
  assert.deepEqual(result.items.map((b) => b.id), ['when-the-jacarandas-fall'])
})

test('sorts by price, title and newest', () => {
  const prices = run('sort=price-asc').items.map((b) => b.priceCents)
  assert.deepEqual(prices, [...prices].sort((a, b) => a - b))
  assert.equal(run('sort=title').items[0]?.title, 'A Quiet Kind of Weather')
  assert.equal(run('').items[0]?.id, 'field-notes-for-the-curious')
})

test('paginates and clamps out-of-range pages', () => {
  assert.equal(run('').items.length, PAGE_SIZE)
  assert.equal(run('page=999').page, 2)
  assert.equal(run('page=-3').page, 1)
  assert.equal(run('page=abc').page, 1)
})

test('rejects malformed input and limits search length', () => {
  const query = parseQuery(new URLSearchParams(`min=-5&max=1e9&sort=drop&q=${'a'.repeat(500)}`))
  assert.equal(query.minCents, null)
  assert.equal(query.maxCents, null)
  assert.equal(query.sort, 'newest')
  assert.equal(query.search.length, 100)
})

test('treats injection and script strings as ordinary text', () => {
  for (const attack of ["' OR '1'='1", '<script>alert(1)</script>', '.*']) {
    assert.equal(run(new URLSearchParams({ q: attack }).toString()).totalItems, 0)
  }
})

test('every book has a unique id and a valid ISBN-13 check digit', () => {
  assert.equal(new Set(books.map((b) => b.id)).size, books.length)
  for (const { isbn } of books) {
    const sum = [...isbn].reduce((t, d, i) => t + Number(d) * (i % 2 ? 3 : 1), 0)
    assert.equal(sum % 10, 0)
  }
})
