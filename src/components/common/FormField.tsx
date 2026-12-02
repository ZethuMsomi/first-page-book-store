import { input } from './styles'

interface FormFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  type?: 'text' | 'email' | 'tel'
  autoComplete?: string
  maxLength?: number
  optional?: boolean
}

/** A labelled text input that shows its own error message. */
export default function FormField({ id, label, value, onChange, error, type = 'text', autoComplete, maxLength = 160, optional }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-taupe-dark"> (optional)</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${input} mt-1`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-burgundy">
          {error}
        </p>
      )}
    </div>
  )
}
