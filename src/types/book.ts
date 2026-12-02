export interface Category {
  id: string
  name: string
  blurb: string
}

export interface Series {
  name: string
  /** Position in the series, e.g. 1 for the first book. */
  number: number
}

export interface Book {
  id: string
  title: string
  authors: string[]
  description: string
  categoryIds: string[]
  /** Simulated price. Money is stored in whole cents to avoid rounding errors. */
  priceCents: number
  /** Simulated stock level. */
  stock: number
  /** Demo ranking: a higher number means more popular. */
  popularity: number
  featured: boolean
  /** Shown in the "BookTok favourites" section. */
  trending: boolean
  /** Simulated date the book was added to the shop (used for "newest"). */
  addedOn: string
  series?: Series
  /** Local file, downloaded by `npm run covers`. A placeholder shows if it is missing. */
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
  trending: boolean
  sort: SortOption
  page: number
}

export interface Page<T> {
  items: T[]
  page: number
  totalPages: number
  totalItems: number
}
