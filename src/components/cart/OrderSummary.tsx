import { formatDelivery, formatPrice } from '../../utils/format'

interface SummaryRow {
  key: string
  title: string
  quantity: number
  unitPriceCents: number
}

interface OrderSummaryProps {
  rows: SummaryRow[]
  subtotalCents: number
  deliveryName: string
  deliveryCents: number
  totalCents: number
}

export default function OrderSummary({ rows, subtotalCents, deliveryName, deliveryCents, totalCents }: OrderSummaryProps) {
  return (
    <div className="border border-taupe bg-paper p-5 shadow-soft">
      <h2 className="text-2xl">Order summary</h2>
      <ul className="mt-4 divide-y divide-taupe border-y border-taupe">
        {rows.map((row) => (
          <li key={row.key} className="flex justify-between gap-4 py-3 text-sm">
            <span>
              {row.title}
              <span className="block text-taupe-dark">
                {row.quantity} × {formatPrice(row.unitPriceCents)}
              </span>
            </span>
            <span className="font-semibold">{formatPrice(row.quantity * row.unitPriceCents)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid grid-cols-[1fr_auto] gap-2 text-sm">
        <dt>Subtotal</dt>
        <dd>{formatPrice(subtotalCents)}</dd>
        <dt>{deliveryName} (demo price)</dt>
        <dd>{formatDelivery(deliveryCents)}</dd>
        <dt className="border-t border-taupe pt-3 text-base font-semibold">Total</dt>
        <dd className="border-t border-taupe pt-3 text-base font-semibold">{formatPrice(totalCents)}</dd>
      </dl>
    </div>
  )
}
