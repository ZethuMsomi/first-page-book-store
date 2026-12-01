import { useEffect, useState } from 'react'

type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; retry: () => void }
  | { status: 'success'; data: T }

interface Result<T> {
  load: () => Promise<T>
  attempt: number
  outcome: { ok: true; data: T } | { ok: false }
}

/**
 * Runs an async function and reports loading, error or success.
 * `load` must keep the same identity between renders: pass a module-level
 * function, or wrap it in useCallback.
 */
export function useAsync<T>(load: () => Promise<T>): AsyncState<T> {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<Result<T> | null>(null)

  useEffect(() => {
    let active = true // ignore answers that arrive after the request changed
    load().then(
      (data) => active && setResult({ load, attempt, outcome: { ok: true, data } }),
      () => active && setResult({ load, attempt, outcome: { ok: false } }),
    )
    return () => {
      active = false
    }
  }, [load, attempt])

  if (!result || result.load !== load || result.attempt !== attempt) return { status: 'loading' }
  if (!result.outcome.ok) return { status: 'error', retry: () => setAttempt((n) => n + 1) }
  return { status: 'success', data: result.outcome.data }
}
