import { useState } from 'react'
import { Link } from 'react-router'
import { useCart } from '../../context/CartContext'
import type { Book } from '../../types/book'
import { MAX_QUANTITY } from '../../utils/cart'
import { primaryButton, textLink } from '../common/styles'
import QuantityStepper from './QuantityStepper'

export default function AddToCart({ book }: { book: Book }) {
  const cart = useCart()
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  if (book.stock <= 0) {
    return <p className="mt-6 border-l-4 border-burgundy pl-4">This book is out of stock.</p>
  }

  // The customer can only add as many copies as are not already in the cart.
  const room = Math.min(book.stock, MAX_QUANTITY) - cart.quantityOf(book.id)
  const max = Math.max(1, room)
  const chosen = Math.min(quantity, max)

  function handleAdd() {
    if (room < 1) return
    cart.add(book, chosen)
    setMessage(`Added ${chosen} ${chosen === 1 ? 'copy' : 'copies'} to your cart.`)
    setQuantity(1)
  }

  return (
    <div className="mt-6">
      <p className="mb-2 text-sm font-medium">Quantity</p>
      <div className="flex flex-wrap items-center gap-4">
        <QuantityStepper label={book.title} value={chosen} max={max} onChange={setQuantity} />
        <button type="button" onClick={handleAdd} disabled={room < 1} className={`${primaryButton} disabled:pointer-events-none disabled:opacity-40`}>
          Add to Cart
        </button>
      </div>
      <p role="status" className="mt-3 min-h-6 text-sm text-forest">
        {room < 1 ? 'All available copies are in your cart.' : message}
        {cart.quantityOf(book.id) > 0 && (
          <>
            {' '}
            <Link to="/cart" className={textLink}>View cart</Link>
          </>
        )}
      </p>
    </div>
  )
}
