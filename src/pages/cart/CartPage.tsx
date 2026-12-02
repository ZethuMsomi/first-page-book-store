import { Trash2 } from 'lucide-react'
import { Link } from 'react-router'
import BookCover from '../../components/books/BookCover'
import QuantityStepper from '../../components/cart/QuantityStepper'
import PageHeading from '../../components/common/PageHeading'
import { LoadError, Loading } from '../../components/common/StatusMessage'
import { container, primaryButton, secondaryButton, textLink } from '../../components/common/styles'
import { useCart } from '../../context/CartContext'
import { useCartLines } from '../../hooks/useCartLines'
import { formatAuthors, formatPrice } from '../../utils/format'

export default function CartPage() {
  const cart = useCart()
  const state = useCartLines()

  if (state.status === 'loading') return <Loading />
  if (state.status === 'error') return <LoadError onRetry={state.retry} />

  const { lines } = state
  const available = lines.filter((line) => line.available)
  const subtotal = available.reduce((sum, line) => sum + line.quantity * line.book.priceCents, 0)

  if (lines.length === 0) {
    return (
      <>
        <PageHeading title="Your cart">
          <p>Your cart is empty. Find your next read and it will wait for you here.</p>
        </PageHeading>
        <div className={`${container} mt-6`}>
          <Link to="/books" className={primaryButton}>Browse books</Link>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeading title="Your cart" />
      <div className={`${container} mt-8 grid items-start gap-10 lg:grid-cols-[1fr_22rem]`}>
        <ul className="divide-y divide-taupe border-y border-taupe">
          {lines.map(({ book, quantity, available: inStock }) => (
            <li key={book.id} className="grid grid-cols-[5rem_1fr] gap-x-4 gap-y-3 py-6 sm:grid-cols-[6rem_1fr_auto]">
              <Link to={`/books/${book.id}`} aria-label={`${book.title}, view book`}>
                <BookCover book={book} alt="" />
              </Link>
              <div>
                <h2 className="text-xl">
                  <Link to={`/books/${book.id}`} className="inline-flex min-h-11 items-center hover:underline">{book.title}</Link>
                </h2>
                <p className="text-sm text-taupe-dark">{formatAuthors(book.authors)}</p>
                <p className="mt-1 text-sm">{formatPrice(book.priceCents)} each</p>
                {!inStock && (
                  <p className="mt-2 text-sm text-burgundy">Out of stock. This book will not be included in checkout.</p>
                )}
              </div>
              <div className="col-span-2 flex flex-wrap items-center justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end">
                {inStock && <QuantityStepper label={book.title} value={quantity} max={Math.min(book.stock, 99)} onChange={(next) => cart.setQuantity(book, next)} />}
                {inStock && <p className="font-semibold">{formatPrice(quantity * book.priceCents)}</p>}
                <button type="button" onClick={() => cart.remove(book.id)} aria-label={`Remove ${book.title} from cart`} className={`${textLink} gap-1`}>
                  <Trash2 aria-hidden="true" size={16} /> Remove
                </button>
              </div>
            </li>
          ))}
        </ul>

        <aside aria-labelledby="cart-summary" className="border border-taupe bg-paper p-5 shadow-soft lg:sticky lg:top-6">
          <h2 id="cart-summary" className="text-2xl">Summary</h2>
          <dl className="mt-4 grid grid-cols-[1fr_auto] gap-2">
            <dt>Subtotal</dt>
            <dd className="font-semibold">{formatPrice(subtotal)}</dd>
          </dl>
          <p className="mt-2 text-sm text-taupe-dark">Delivery is chosen at checkout. This is a demonstration shop with simulated prices.</p>
          <div className="mt-6 grid gap-3">
            {available.length > 0 ? (
              <Link to="/checkout" className={primaryButton}>Proceed to Checkout</Link>
            ) : (
              <p className="text-sm text-burgundy">Nothing in your cart can be ordered right now.</p>
            )}
            <Link to="/books" className={secondaryButton}>Continue shopping</Link>
          </div>
        </aside>
      </div>
    </>
  )
}
