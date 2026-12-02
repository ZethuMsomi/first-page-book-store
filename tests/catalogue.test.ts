import assert from 'node:assert/strict'
import { test } from 'node:test'
import { books } from '../src/data/books.ts'
import { categories } from '../src/data/categories.ts'
import { PAGE_SIZE, parseQuery, queryBooks } from '../src/utils/catalogue.ts'

const run = (params: string) => queryBooks(books, parseQuery(new URLSearchParams(params)))

test('searches titles, authors and series, ignoring case', () => {
  assert.equal(run('q=FOURTH+wing').items[0]?.id, 'fourth-wing')
  assert.equal(run("q=hoover").items[0]?.id, "verity")
  assert.equal(run('q=chloe+walsh').totalItems, 6)
  assert.equal(run('q=empyrean').totalItems, 3)
})

test('combines category, author, price and trending filters', () => {
  assert.deepEqual(run('category=romance&author=Chloe+Walsh&max=290').items.map((b) => b.id), [])
  assert.equal(run('category=romance&author=Chloe+Walsh').totalItems, 6)
  assert.ok(run('trending=1&category=romance').items.every((b) => b.trending))
})

test('sorts by price, title and newest', () => {
  const prices = run('sort=price-asc').items.map((b) => b.priceCents)
  assert.deepEqual(prices, [...prices].sort((a, b) => a - b))
  const titles = books.map((b) => b.title).sort((a, b) => a.localeCompare(b))
  assert.equal(run('sort=title').items[0]?.title, titles[0])
  const newest = [...books].sort((a, b) => b.addedOn.localeCompare(a.addedOn))[0]
  assert.equal(run('').items[0]?.id, newest?.id)
})

test('paginates and clamps out-of-range pages', () => {
  const pages = Math.ceil(books.length / PAGE_SIZE)
  assert.equal(run('').items.length, PAGE_SIZE)
  assert.equal(run('page=999').page, pages)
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

test('catalogue data is consistent', () => {
  const ids = new Set(books.map((b) => b.id))
  assert.equal(ids.size, books.length)
  const categoryIds = new Set(categories.map((c) => c.id))
  for (const book of books) {
    assert.ok(book.categoryIds.length > 0 && book.categoryIds.every((id) => categoryIds.has(id)), book.id)
    assert.ok(Number.isInteger(book.priceCents) && book.priceCents > 0, book.id)
    assert.ok(Number.isInteger(book.stock) && book.stock >= 0, book.id)
    assert.ok(!/[<>]/.test(book.description + book.title), book.id)
  }
  for (const category of categories) assert.ok(books.some((b) => b.categoryIds.includes(category.id)), category.id)
  const seriesKeys = books.filter((b) => b.series).map((b) => `${b.series?.name}#${b.series?.number}`)
  assert.equal(new Set(seriesKeys).size, seriesKeys.length)
})
