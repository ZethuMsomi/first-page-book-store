import assert from 'node:assert/strict'
import { test } from 'node:test'
import { emptyForm, validateCheckout, type CheckoutForm } from '../src/utils/checkout.ts'
import { calculateTotals, deliveryOptions, generateReference } from '../src/utils/order.ts'

const [standard, express, collection] = deliveryOptions
const lines = [{ quantity: 2, unitPriceCents: 29900 }, { quantity: 1, unitPriceCents: 12900 }]

test('delivery options match the demonstration prices', () => {
  assert.deepEqual(deliveryOptions.map((o) => o.costCents), [7500, 12000, 0])
})

test('totals include the selected delivery cost', () => {
  assert.deepEqual(calculateTotals(lines, standard), { subtotalCents: 72700, deliveryCents: 7500, totalCents: 80200 })
  assert.equal(calculateTotals(lines, express).totalCents, 84700)
  assert.equal(calculateTotals(lines, collection).totalCents, 72700)
})

test('order references look right and differ', () => {
  const refs = new Set(Array.from({ length: 200 }, () => generateReference(new Date('2026-12-02T10:00:00Z'))))
  assert.equal(refs.size, 200)
  for (const ref of refs) assert.match(ref, /^FP-261202-[A-HJ-NP-Z2-9]{6}$/)
})

const valid: CheckoutForm = {
  fullName: 'Thandi Nkosi', email: 'thandi@example.com', phone: '082 123 4567',
  line1: '12 Long Street', suburb: '', city: 'Cape Town', province: 'Western Cape', postalCode: '8001',
}

test('a complete form is valid', () => {
  assert.deepEqual(validateCheckout(valid, false), {})
})

test('an empty form reports every required field', () => {
  assert.deepEqual(Object.keys(validateCheckout(emptyForm, false)).sort(), ['city', 'email', 'fullName', 'line1', 'phone', 'postalCode', 'province'])
})

test('collection does not need an address', () => {
  assert.deepEqual(validateCheckout({ ...valid, line1: '', city: '', province: '', postalCode: '' }, true), {})
})

test('bad emails, phones and postal codes are rejected', () => {
  const errors = validateCheckout({ ...valid, email: 'nope', phone: '12345', postalCode: '80' }, false)
  assert.deepEqual(Object.keys(errors).sort(), ['email', 'phone', 'postalCode'])
  assert.equal(validateCheckout({ ...valid, phone: '+27821234567' }, false).phone, undefined)
  assert.ok(validateCheckout({ ...valid, province: 'Atlantis' }, false).province)
})
