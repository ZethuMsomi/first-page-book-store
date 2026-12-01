import { useState, type FormEvent } from 'react'
import { container, input, primaryButton } from '../common/styles'

type Status = 'idle' | 'invalid' | 'success'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    setStatus(valid ? 'success' : 'invalid')
    // Privacy: this demo does not send or store the address.
    if (valid) setEmail('')
  }

  return (
    <section aria-labelledby="newsletter-heading" className={`${container} mt-20`}>
      <h2 id="newsletter-heading" className="text-3xl">
        Letters for readers
      </h2>
      <p className="mt-2 text-taupe-dark">
        Try our newsletter form. This is a demo: your address is not sent or saved.
      </p>
      <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-lg">
        <label htmlFor="newsletter-email" className="text-sm font-medium">
          Email address
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setStatus('idle')
            }}
            aria-invalid={status === 'invalid'}
            aria-describedby="newsletter-status"
            className={input}
          />
          <button type="submit" className={primaryButton}>
            Subscribe
          </button>
        </div>
        <p id="newsletter-status" role="status" className={`mt-2 min-h-6 text-sm ${status === 'invalid' ? 'text-burgundy' : 'text-forest'}`}>
          {status === 'invalid' && 'Enter a valid email address, such as name@example.com.'}
          {status === 'success' && 'Demo sign-up complete. No email will be sent.'}
        </p>
      </form>
    </section>
  )
}
