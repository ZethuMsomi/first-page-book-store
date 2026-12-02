// The only module that knows where book data comes from.
// Later, each function body becomes a fetch() call to the Spring Boot API.
import { books } from '../data/books'
import { categories } from '../data/categories'
import type { Book, BookQuery, Category, Page } from '../types/book'
import { queryBooks } from '../utils/catalogue'

export interface HomeData {
  featured: Book[]
  newArrivals: Book[]
  popular: Book[]
  trending: Book[]
  categories: Category[]
}

export async function getHomeData(): Promise<HomeData> {
  return {
    featured: books.filter((book) => book.featured).slice(0, 4),
    newArrivals: [...books].sort((a, b) => b.addedOn.localeCompare(a.addedOn)).slice(0, 4),
    popular: [...books].sort((a, b) => b.popularity - a.popularity).slice(0, 4),
    trending: books.filter((book) => book.trending).sort((a, b) => b.popularity - a.popularity).slice(0, 4),
    categories,
  }
}

/** Used by the cart and checkout. Unknown ids are simply left out. */
export async function getBooksByIds(ids: string[]): Promise<Book[]> {
  return books.filter((book) => ids.includes(book.id))
}

export async function searchBooks(query: BookQuery): Promise<Page<Book>> {
  return queryBooks(books, query)
}

export async function getFilterOptions(): Promise<{ categories: Category[]; authors: string[] }> {
  const authors = [...new Set(books.flatMap((book) => book.authors))].sort()
  return { categories, authors }
}

export interface BookDetails {
  book: Book
  categories: Category[]
  related: Book[]
}

/** Resolves to null when no book has this id (the API equivalent of a 404). */
export async function getBookDetails(id: string): Promise<BookDetails | null> {
  const book = books.find((item) => item.id === id)
  if (!book) return null
  const shares = (other: Book) => other.categoryIds.some((c) => book.categoryIds.includes(c))
  return {
    book,
    categories: categories.filter((category) => book.categoryIds.includes(category.id)),
    related: books.filter((other) => other.id !== id && shares(other)).slice(0, 4),
  }
}
