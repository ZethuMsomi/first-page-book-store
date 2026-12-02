import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import OrderSummary from '../../components/cart/OrderSummary'
import FormField from '../../components/common/FormField'
import PageHeading from '../../components/common/PageHeading'
import { LoadError, Loading } from '../../components/common/StatusMessage'
import { container, input, primaryButton, secondaryButton } from '../../components/common/styles'
import { useCart } from '../../context/CartContext'
import { useCartLines } from '../../hooks/useCartLines'
import { emptyForm, FIELD_ORDER, provinces, validateCheckout, type CheckoutErrors, type CheckoutForm } from '../../utils/checkout'
import { formatDelivery, formatPrice } from '../../utils/format'
import { calculateTotals, deliveryOptions, generateReference, saveOrder, type DeliveryId } from '../../utils/order'

type Outcome = 'approved' | 'declined' | 'cancelled'

const legend = 'mb-3 font-display text-2xl'
const choice = 'flex min-h-11 cursor-pointer items-start gap-3 border border-taupe-mid bg-paper p-4 has-checked:border-forest has-checked:ring-1 has-checked:ring-forest'

export default function CheckoutPage() {
  const cart = useCart()
  const state = useCartLines()
  const navigate = useNavigate()
  const [form, setForm] = useState<CheckoutForm>(emptyForm)
  const [errors, setErrors] = useState<CheckoutErrors>({})
  const [deliveryId, setDeliveryId] = useState<DeliveryId>('standard')
  const [method, setMethod] = useState('card')
  const [outcome, setOutcome] = useState<Outcome>('approved')
  const [notice, setNotice] = useState('')
  const [processing, setProcessing] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  if (state.status === 'loading') return <Loading />
  if (state.status === 'error') return <LoadError onRetry={state.retry} />

  const lines = state.lines.filter((line) => line.available)
  if (lines.length === 0) {
    return (
      <>
        <PageHeading title="Checkout">
          <p>There is nothing to check out. Add a book to your cart first.</p>
        </PageHeading>
        <div className={`${container} mt-6`}>
          <Link to="/books" className={primaryButton}>Browse books</Link>
        </div>
      </>
    )
  }

  const delivery = deliveryOptions.find((option) => option.id === deliveryId) ?? deliveryOptions[0]
  const collection = delivery.id === 'collection'
  const items = lines.map((line) => ({ quantity: line.quantity, unitPriceCents: line.book.priceCents }))
  const totals = calculateTotals(items, delivery)

  const update = (name: keyof CheckoutForm) => (value: string) => {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }
  const field = (name: keyof CheckoutForm) => ({ id: `checkout-${name}`, value: form[name], onChange: update(name), error: errors[name] })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (processing) return
    setNotice('')
    const found = validateCheckout(form, collection)
    setErrors(found)
    const first = FIELD_ORDER.find((name) => found[name])
    if (first) {
      document.getElementById(`checkout-${first}`)?.focus()
      return
    }
    setProcessing(true)
    // A short pause makes the simulated payment feel real.
    timer.current = window.setTimeout(() => {
      setProcessing(false)
      if (outcome !== 'approved') {
        setNotice(
          outcome === 'declined'
            ? 'Demonstration payment declined. No order was created and your cart is unchanged. Choose "Approved" to complete the demo.'
            : 'Demonstration payment cancelled. No order was created and your cart is unchanged.',
        )
        return
      }
      saveOrder({
        reference: generateReference(),
        placedAt: new Date().toISOString(),
        firstName: form.fullName.trim().split(/\s+/)[0],
        delivery,
        lines: lines.map((line) => ({ title: line.book.title, authors: line.book.authors, quantity: line.quantity, unitPriceCents: line.book.priceCents })),
        ...totals,
      })
      cart.clear()
      navigate('/order-confirmation')
    }, 700)
  }

  return (
    <>
      <PageHeading title="Checkout">
        <p>Review your order and complete this demonstration checkout.</p>
      </PageHeading>
      <div className={`${container} mt-8 grid items-start gap-10 lg:grid-cols-[1fr_24rem]`}>
        <form noValidate onSubmit={handleSubmit} className="grid gap-10">
          <p className="border-l-4 border-burgundy bg-paper p-4 text-sm">
            <strong>Demonstration only.</strong> No payment is taken, no bank details are collected, and nothing will be delivered. Delivery prices are simulated.
          </p>
          {notice && <p role="alert" className="border-l-4 border-burgundy bg-paper p-4">{notice}</p>}

          <fieldset className="grid gap-4">
            <legend className={legend}>Contact details</legend>
            <FormField label="Full name" autoComplete="name" {...field('fullName')} />
            <FormField label="Email address" type="email" autoComplete="email" maxLength={254} {...field('email')} />
            <FormField label="Phone number" type="tel" autoComplete="tel" maxLength={20} {...field('phone')} />
          </fieldset>

          <fieldset className="grid gap-3">
            <legend className={legend}>Delivery method</legend>
            {deliveryOptions.map((option) => (
              <label key={option.id} className={choice}>
                <input type="radio" name="delivery" value={option.id} checked={deliveryId === option.id} onChange={() => setDeliveryId(option.id)} className="mt-1 size-4 accent-forest" />
                <span className="flex-1">
                  <span className="block font-medium">{option.name}</span>
                  <span className="block text-sm text-taupe-dark">{option.estimate}</span>
                </span>
                <span className="font-semibold">{formatDelivery(option.costCents)}</span>
              </label>
            ))}
            <p className="text-sm text-taupe-dark">Delivery times and prices are for demonstration.</p>
          </fieldset>

          {collection ? (
            <p className="border-l-4 border-taupe pl-4 text-sm">Collection: no delivery address is needed. This is a demonstration, so there is no real store.</p>
          ) : (
            <fieldset className="grid gap-4">
              <legend className={legend}>Delivery address</legend>
              <FormField label="Street address" autoComplete="address-line1" {...field('line1')} />
              <FormField label="Suburb" autoComplete="address-level3" optional maxLength={100} {...field('suburb')} />
              <FormField label="City or town" autoComplete="address-level2" maxLength={100} {...field('city')} />
              <div>
                <label htmlFor="checkout-province" className="block text-sm font-medium">Province</label>
                <select
                  id="checkout-province"
                  value={form.province}
                  autoComplete="address-level1"
                  onChange={(event) => update('province')(event.target.value)}
                  aria-invalid={errors.province ? true : undefined}
                  aria-describedby={errors.province ? 'checkout-province-error' : undefined}
                  className={`${input} mt-1`}
                >
                  <option value="">Choose a province</option>
                  {provinces.map((province) => <option key={province}>{province}</option>)}
                </select>
                {errors.province && <p id="checkout-province-error" className="mt-1 text-sm text-burgundy">{errors.province}</p>}
              </div>
              <FormField label="Postal code" autoComplete="postal-code" maxLength={4} {...field('postalCode')} />
            </fieldset>
          )}

          <fieldset className="grid gap-3">
            <legend className={legend}>Payment (simulated)</legend>
            {[['card', 'Simulated card payment'], ['eft', 'Simulated instant EFT']].map(([value, label]) => (
              <label key={value} className={choice}>
                <input type="radio" name="payment" value={value} checked={method === value} onChange={() => setMethod(value)} className="mt-1 size-4 accent-forest" />
                <span className="font-medium">{label}</span>
              </label>
            ))}
            <div>
              <label htmlFor="checkout-outcome" className="block text-sm font-medium">Demonstration outcome</label>
              <select id="checkout-outcome" value={outcome} onChange={(event) => setOutcome(event.target.value as Outcome)} className={`${input} mt-1`}>
                <option value="approved">Payment approved</option>
                <option value="declined">Payment declined</option>
                <option value="cancelled">Payment cancelled</option>
              </select>
              <p className="mt-1 text-sm text-taupe-dark">Pick an outcome to see how each one behaves. No card details are asked for.</p>
            </div>
          </fieldset>

          <div className="grid gap-3 sm:grid-cols-2">
            <button type="submit" disabled={processing} className={`${primaryButton} disabled:opacity-60`}>
              {processing ? 'Processing…' : `Place demo order · ${formatPrice(totals.totalCents)}`}
            </button>
            <Link to="/cart" className={secondaryButton}>Back to cart</Link>
          </div>
        </form>

        <aside aria-label="Order review" className="lg:sticky lg:top-6">
          <OrderSummary
            rows={lines.map((line) => ({ key: line.book.id, title: line.book.title, quantity: line.quantity, unitPriceCents: line.book.priceCents }))}
            subtotalCents={totals.subtotalCents}
            deliveryName={delivery.name}
            deliveryCents={totals.deliveryCents}
            totalCents={totals.totalCents}
          />
          <Link to="/cart" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-forest underline underline-offset-4 hover:text-burgundy">
            Change items in cart
          </Link>
        </aside>
      </div>
    </>
  )
}
