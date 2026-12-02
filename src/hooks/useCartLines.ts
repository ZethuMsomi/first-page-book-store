import { useCallback, useState } from 'react'
import { useCart } from '../context/CartContext'
import { getBooksByIds } from '../services/bookService'
import type { Book } from '../types/book'
import { useAsync } from './useAsync'

export interface CartLine {
  book: Book
  /** Never more than the stock level. */
  quantity: number
  /** False when the book is out of stock. Such lines are left out of totals. */
  available: boolean
}

export type CartLinesState =
  | { status: 'loading' }
  | { status: 'error'; retry: () => void }
  | { status: 'success'; lines: CartLine[] }

/** Joins the saved cart (ids and quantities) with full book details from the service. */
export function useCartLines(): CartLinesState {
  const { items } = useCart()
  // Book details are fetched once, for the books in the cart when the page opens.
  // Removing a line later therefore never flashes a loading state.
  const [initialIds] = useState(() => items.map((item) => item.bookId))
  const load = useCallback(() => getBooksByIds(initialIds), [initialIds])
  const state = useAsync(load)

  if (state.status !== 'success') return state
  const byId = new Map(state.data.map((book) => [book.id, book]))
  const lines = items.flatMap((item): CartLine[] => {
    const book = byId.get(item.bookId)
    if (!book) return []
    const available = book.stock > 0
    return [{ book, available, quantity: available ? Math.min(item.quantity, book.stock) : 0 }]
  })
  return { status: 'success', lines }
}
