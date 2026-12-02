// Pure functions: the same input always gives the same output, so they are easy to test.
import type { Book, BookQuery, Page, SortOption } from '../types/book'

export const PAGE_SIZE = 8
export const MAX_SEARCH_LENGTH = 100
const SORTS: SortOption[] = ['newest', 'title', 'price-asc', 'price-desc']

/** Turns a rand amount typed into the URL into cents. Invalid values become null. */
function randToCents(value: string | null): number | null {
  if (!value || !/^\d{1,6}(\.\d{1,2})?$/.test(value)) return null
  return Math.round(Number(value) * 100)
}

/** URL parameters are user input, so every one is checked before use. */
export function parseQuery(params: URLSearchParams): BookQuery {
  const page = Number(params.get('page'))
  return {
    search: (params.get('q') ?? '').trim().slice(0, MAX_SEARCH_LENGTH),
    categoryId: params.get('category') ?? '',
    author: params.get('author') ?? '',
    minCents: randToCents(params.get('min')),
    maxCents: randToCents(params.get('max')),
    trending: params.get('trending') === '1',
    sort: SORTS.find((option) => option === params.get('sort')) ?? 'newest',
    page: Number.isInteger(page) && page > 0 ? page : 1,
  }
}

const comparators: Record<SortOption, (a: Book, b: Book) => number> = {
  newest: (a, b) => b.addedOn.localeCompare(a.addedOn),
  title: (a, b) => a.title.localeCompare(b.title),
  'price-asc': (a, b) => a.priceCents - b.priceCents,
  'price-desc': (a, b) => b.priceCents - a.priceCents,
}

export function queryBooks(all: Book[], query: BookQuery): Page<Book> {
  // Plain text matching. We never build a regular expression from user input.
  const term = query.search.toLowerCase()
  const matches = all
    .filter(
      (book) =>
        (!term || [book.title, ...book.authors, book.series?.name ?? ''].some((text) => text.toLowerCase().includes(term))) &&
        (!query.categoryId || book.categoryIds.includes(query.categoryId)) &&
        (!query.trending || book.trending) &&
        (!query.author || book.authors.includes(query.author)) &&
        (query.minCents === null || book.priceCents >= query.minCents) &&
        (query.maxCents === null || book.priceCents <= query.maxCents),
    )
    .sort(comparators[query.sort]) // filter() made a copy, so `all` is not changed

  const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE))
  const page = Math.min(query.page, totalPages)
  return {
    items: matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    page,
    totalPages,
    totalItems: matches.length,
  }
}
