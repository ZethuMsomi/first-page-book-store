export interface CheckoutForm {
  fullName: string
  email: string
  phone: string
  line1: string
  suburb: string
  city: string
  province: string
  postalCode: string
}

export type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>

export const emptyForm: CheckoutForm = {
  fullName: '', email: '', phone: '', line1: '', suburb: '', city: '', province: '', postalCode: '',
}

export const provinces = [
  'Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo',
  'Mpumalanga', 'North West', 'Northern Cape', 'Western Cape',
]

/** Field order on the page. The first invalid field receives focus. */
export const FIELD_ORDER: (keyof CheckoutForm)[] = [
  'fullName', 'email', 'phone', 'line1', 'suburb', 'city', 'province', 'postalCode',
]

/** Returns an error message for each invalid field. An empty object means valid. */
export function validateCheckout(form: CheckoutForm, collection: boolean): CheckoutErrors {
  const errors: CheckoutErrors = {}
  const name = form.fullName.trim()
  if (name.length < 2 || !/\p{L}/u.test(name)) errors.fullName = 'Enter your full name.'
  else if (name.length > 120) errors.fullName = 'Your name must be 120 characters or fewer.'

  const email = form.email.trim()
  if (!email) errors.email = 'Enter your email address.'
  else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address, such as name@example.com.'
  }

  const phone = form.phone.replace(/[\s-]/g, '')
  if (!phone) errors.phone = 'Enter a phone number.'
  else if (!/^(\+27|0)\d{9}$/.test(phone)) errors.phone = 'Enter a South African number, such as 082 123 4567.'

  if (!collection) {
    if (!form.line1.trim()) errors.line1 = 'Enter the street address.'
    else if (form.line1.trim().length > 160) errors.line1 = 'Use 160 characters or fewer.'
    if (form.suburb.trim().length > 100) errors.suburb = 'Use 100 characters or fewer.'
    if (!form.city.trim()) errors.city = 'Enter the city or town.'
    else if (form.city.trim().length > 100) errors.city = 'Use 100 characters or fewer.'
    if (!provinces.includes(form.province)) errors.province = 'Choose a province.'
    if (!/^\d{4}$/.test(form.postalCode.trim())) errors.postalCode = 'Enter a 4-digit postal code.'
  }
  return errors
}
