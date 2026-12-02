import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { getBooksByIds } from '../services/bookService'
import type { Book } from '../types/book'
import { cartCount, cartReducer, parseStoredCart, type CartItem } from '../utils/cart'

const STORAGE_KEY = 'firstpage.cart.v1'

interface CartValue {
  items: CartItem[]
  /** Total number of books, for the header badge. */
  count: number
  quantityOf: (bookId: string) => number
  add: (book: Book, quantity: number) => void
  setQuantity: (book: Book, quantity: number) => void
  remove: (bookId: string) => void
  clear: () => void
}

const CartContext = createContext<CartValue | null>(null)

function loadCart(): CartItem[] {
  try {
    return parseStoredCart(localStorage.getItem(STORAGE_KEY))
  } catch {
    return [] // storage blocked, e.g. in a private window
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)

  // Save every change, so the cart survives a page refresh.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* the cart still works for this visit */
    }
  }, [items])

  // Once, on start: drop saved books that no longer exist in the catalogue.
  useEffect(() => {
    const ids = items.map((item) => item.bookId)
    if (ids.length === 0) return
    let active = true
    getBooksByIds(ids)
      .then((found) => {
        if (!active) return
        const known = new Set(found.map((book) => book.id))
        for (const id of ids) if (!known.has(id)) dispatch({ type: 'remove', bookId: id })
      })
      .catch(() => {})
    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const value = useMemo<CartValue>(
    () => ({
      items,
      count: cartCount(items),
      quantityOf: (bookId) => items.find((item) => item.bookId === bookId)?.quantity ?? 0,
      add: (book, quantity) => dispatch({ type: 'add', bookId: book.id, quantity, max: book.stock }),
      setQuantity: (book, quantity) => dispatch({ type: 'set', bookId: book.id, quantity, max: book.stock }),
      remove: (bookId) => dispatch({ type: 'remove', bookId }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [items],
  )
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartValue {
  const value = useContext(CartContext)
  if (!value) throw new Error('useCart must be used inside <CartProvider>')
  return value
}
