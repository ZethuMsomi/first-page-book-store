// Delivery options, totals, order references and the saved order summary.
// DEMONSTRATION values only. A real shop would calculate these on the server.
export type DeliveryId = 'standard' | 'express' | 'collection'

export interface DeliveryOption {
  id: DeliveryId
  name: string
  estimate: string
  costCents: number
}

export const deliveryOptions: DeliveryOption[] = [
  { id: 'standard', name: 'Standard delivery', estimate: '3–5 business days', costCents: 7500 },
  { id: 'express', name: 'Express delivery', estimate: '1–2 business days', costCents: 12000 },
  { id: 'collection', name: 'Collection', estimate: 'Ready in 1–2 business days', costCents: 0 },
]

export interface Totals {
  subtotalCents: number
  deliveryCents: number
  totalCents: number
}

export function calculateTotals(
  lines: { quantity: number; unitPriceCents: number }[],
  delivery: DeliveryOption,
): Totals {
  const subtotalCents = lines.reduce((sum, line) => sum + line.quantity * line.unitPriceCents, 0)
  return { subtotalCents, deliveryCents: delivery.costCents, totalCents: subtotalCents + delivery.costCents }
}

// No 0/O or 1/I, which are easy to confuse when reading a reference aloud.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

/** For example FP-261202-K7Q2MX. Random, but it is not a real order number. */
export function generateReference(date: Date = new Date()): string {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(6))
  const code = [...bytes].map((byte) => ALPHABET[byte % ALPHABET.length]).join('')
  return `FP-${date.toISOString().slice(2, 10).replaceAll('-', '')}-${code}`
}

export interface PlacedOrder {
  reference: string
  placedAt: string
  /** Only the first name is kept, so the confirmation can greet the customer. */
  firstName: string
  delivery: DeliveryOption
  lines: { title: string; authors: string[]; quantity: number; unitPriceCents: number }[]
  subtotalCents: number
  deliveryCents: number
  totalCents: number
}

const ORDER_KEY = 'firstpage.lastOrder.v1'

// sessionStorage is emptied when the tab closes. Address and phone are never saved.
export function saveOrder(order: PlacedOrder): void {
  try {
    sessionStorage.setItem(ORDER_KEY, JSON.stringify(order))
  } catch {
    /* storage unavailable: the confirmation page will say there is no recent order */
  }
}

export function loadOrder(): PlacedOrder | null {
  try {
    const data: unknown = JSON.parse(sessionStorage.getItem(ORDER_KEY) ?? 'null')
    if (typeof data !== 'object' || data === null) return null
    const order = data as PlacedOrder
    const valid =
      typeof order.reference === 'string' &&
      typeof order.totalCents === 'number' &&
      Array.isArray(order.lines) &&
      typeof order.delivery?.name === 'string'
    return valid ? order : null
  } catch {
    return null
  }
}
