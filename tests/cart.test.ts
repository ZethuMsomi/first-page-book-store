import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cartCount, cartReducer, MAX_QUANTITY, parseStoredCart, type CartItem } from '../src/utils/cart.ts'

const add = (items: CartItem[], bookId: string, quantity: number, max = 10) =>
  cartReducer(items, { type: 'add', bookId, quantity, max })

test('adding the same book twice raises the quantity instead of duplicating the line', () => {
  const items = add(add([], 'a', 1), 'a', 2)
  assert.deepEqual(items, [{ bookId: 'a', quantity: 3 }])
})

test('quantities never exceed stock or the maximum', () => {
  assert.equal(add(add([], 'a', 4, 5), 'a', 4, 5)[0]?.quantity, 5)
  assert.equal(add([], 'a', 500, 1000)[0]?.quantity, MAX_QUANTITY)
})

test('invalid quantities and out-of-stock books are ignored', () => {
  assert.deepEqual(add([], 'a', 0), [])
  assert.deepEqual(add([], 'a', -3), [])
  assert.deepEqual(add([], 'a', Number.NaN), [])
  assert.deepEqual(add([], 'a', 1, 0), [])
})

test('set, remove and clear', () => {
  const start = add(add([], 'a', 2), 'b', 1)
  assert.equal(cartReducer(start, { type: 'set', bookId: 'a', quantity: 0, max: 10 })[0]?.quantity, 1)
  assert.equal(cartReducer(start, { type: 'set', bookId: 'a', quantity: 9, max: 4 })[0]?.quantity, 4)
  assert.deepEqual(cartReducer(start, { type: 'remove', bookId: 'a' }), [{ bookId: 'b', quantity: 1 }])
  assert.deepEqual(cartReducer(start, { type: 'clear' }), [])
  assert.equal(cartCount(start), 3)
})

test('stored carts are validated and merged', () => {
  assert.deepEqual(parseStoredCart(null), [])
  assert.deepEqual(parseStoredCart('not json'), [])
  assert.deepEqual(parseStoredCart('{"a":1}'), [])
  const raw = JSON.stringify([
    { bookId: 'a', quantity: 2 }, { bookId: 'a', quantity: 3 },
    { bookId: 'b', quantity: -1 }, { bookId: 'c', quantity: 1.5 },
    { bookId: 5, quantity: 1 }, null, 'x', { bookId: 'd', quantity: 1 },
  ])
  assert.deepEqual(parseStoredCart(raw), [{ bookId: 'a', quantity: 5 }, { bookId: 'd', quantity: 1 }])
})
