import { container, primaryButton } from './styles'

export function Loading() {
  return (
    <p role="status" className={`${container} min-h-96 py-16 text-taupe-dark`}>
      Loading…
    </p>
  )
}

export function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className={`${container} py-16`}>
      <p className="mb-4">We could not load this page.</p>
      <button type="button" onClick={onRetry} className={primaryButton}>
        Try again
      </button>
    </div>
  )
}
