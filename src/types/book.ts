export interface Category {
  id: string
  name: string
  blurb: string
}

export interface Book {
  id: string
  title: string
  authors: string[]
  description: string
  openingLine: string
  isbn: string
  publisher: string
  /** ISO date, e.g. "2026-03-14". */
  publishedOn: string
  categoryIds: string[]
  /** Money is stored in whole cents to avoid rounding errors. */
  priceCents: number
  stock: number
  /** Demo ranking: a higher number means more popular. */
  popularity: number
  featured: boolean
  coverUrl: string
}

export interface Collection {
  id: string
  title: string
  description: string
  categoryId: string
}

export type SortOption = 'newest' | 'title' | 'price-asc' | 'price-desc'

export interface BookQuery {
  search: string
  categoryId: string
  author: string
  minCents: number | null
  maxCents: number | null
  sort: SortOption
  page: number
}

export interface Page<T> {
  items: T[]
  page: number
  totalPages: number
  totalItems: number
}
