// Pure cart logic. It has no React in it, so it is easy to test.
export interface CartItem {
  bookId: string
  quantity: number
}

export const MAX_QUANTITY = 99

export type CartAction =
  | { type: 'add'; bookId: string; quantity: number; max: number }
  | { type: 'set'; bookId: string; quantity: number; max: number }
  | { type: 'remove'; bookId: string }
  | { type: 'clear' }

/** Keeps a quantity between 1 and the smaller of the stock level and MAX_QUANTITY. */
function clamp(quantity: number, max: number): number {
  if (!Number.isFinite(quantity)) return 1
  return Math.max(1, Math.min(Math.floor(quantity), max, MAX_QUANTITY))
}

export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      if (action.max < 1 || !Number.isFinite(action.quantity) || action.quantity < 1) return items
      if (!items.some((item) => item.bookId === action.bookId)) {
        return [...items, { bookId: action.bookId, quantity: clamp(action.quantity, action.max) }]
      }
      // Adding a book that is already in the cart raises its quantity, with no duplicate line.
      return items.map((item) =>
        item.bookId === action.bookId
          ? { ...item, quantity: clamp(item.quantity + action.quantity, action.max) }
          : item,
      )
    }
    case 'set':
      if (action.max < 1) return items
      return items.map((item) =>
        item.bookId === action.bookId ? { ...item, quantity: clamp(action.quantity, action.max) } : item,
      )
    case 'remove':
      return items.filter((item) => item.bookId !== action.bookId)
    case 'clear':
      return []
  }
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0)
}

/** localStorage can hold anything, so the stored text is checked, never trusted. */
export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return []
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return []
  }
  if (!Array.isArray(data)) return []
  const merged = new Map<string, number>()
  for (const entry of data.slice(0, 200)) {
    if (typeof entry !== 'object' || entry === null) continue
    const { bookId, quantity } = entry as Record<string, unknown>
    if (typeof bookId !== 'string' || bookId.length === 0 || bookId.length > 100) continue
    if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1) continue
    merged.set(bookId, Math.min((merged.get(bookId) ?? 0) + quantity, MAX_QUANTITY))
  }
  return [...merged].map(([bookId, quantity]) => ({ bookId, quantity }))
}
