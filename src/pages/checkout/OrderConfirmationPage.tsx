import { useState } from 'react'
import { Link } from 'react-router'
import OrderSummary from '../../components/cart/OrderSummary'
import PageHeading from '../../components/common/PageHeading'
import { container, primaryButton, secondaryButton } from '../../components/common/styles'
import { formatDate } from '../../utils/format'
import { loadOrder } from '../../utils/order'

export default function OrderConfirmationPage() {
  const [order] = useState(loadOrder)

  if (!order) {
    return (
      <>
        <PageHeading title="No recent order">
          <p>There is no demonstration order to show. Orders are only kept until you close this tab.</p>
        </PageHeading>
        <div className={`${container} mt-6`}>
          <Link to="/" className={primaryButton}>Return to the bookstore</Link>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeading title={order.firstName ? `Thank you, ${order.firstName}` : 'Thank you'}>
        <p>Your demonstration order is confirmed.</p>
      </PageHeading>
      <div className={`${container} mt-8 grid items-start gap-10 lg:grid-cols-[1fr_24rem]`}>
        <div>
          <p className="border-l-4 border-burgundy bg-paper p-4 text-sm">
            <strong>This was a simulated order.</strong> No payment was taken, no email was sent and nothing will be delivered.
          </p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-taupe-dark">Order reference</dt>
              <dd className="font-display text-3xl" data-testid="reference">{order.reference}</dd>
            </div>
            <div>
              <dt className="text-sm text-taupe-dark">Placed on</dt>
              <dd className="text-lg">{formatDate(order.placedAt)}</dd>
            </div>
            <div>
              <dt className="text-sm text-taupe-dark">Delivery option</dt>
              <dd className="text-lg">{order.delivery.name}</dd>
              <dd className="text-sm text-taupe-dark">{order.delivery.estimate} (simulated)</dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/" className={primaryButton}>Return to the bookstore</Link>
            <Link to="/books" className={secondaryButton}>Keep browsing</Link>
          </div>
        </div>
        <OrderSummary
          rows={order.lines.map((line) => ({ key: line.title, title: line.title, quantity: line.quantity, unitPriceCents: line.unitPriceCents }))}
          subtotalCents={order.subtotalCents}
          deliveryName={order.delivery.name}
          deliveryCents={order.deliveryCents}
          totalCents={order.totalCents}
        />
      </div>
    </>
  )
}
