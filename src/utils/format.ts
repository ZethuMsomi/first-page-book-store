/** 24900 -> "R249.00" */
export function formatPrice(cents: number): string {
  return `R${(cents / 100).toFixed(2)}`
}

export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-ZA', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(isoDate),
  )
}

export function stockLabel(stock: number): string {
  if (stock <= 0) return 'Out of stock'
  if (stock <= 5) return `Only ${stock} left`
  return 'In stock'
}
