import { Minus, Plus } from 'lucide-react'

interface QuantityStepperProps {
  /** The book title, used in the button labels for screen readers. */
  label: string
  value: number
  max: number
  onChange: (next: number) => void
}

const stepButton =
  'grid size-11 place-items-center border border-taupe-mid bg-paper hover:bg-ivory disabled:pointer-events-none disabled:opacity-40'

export default function QuantityStepper({ label, value, max, onChange }: QuantityStepperProps) {
  return (
    <div className="inline-flex items-center">
      <button type="button" aria-label={`Decrease quantity of ${label}`} disabled={value <= 1} onClick={() => onChange(value - 1)} className={stepButton}>
        <Minus aria-hidden="true" size={16} />
      </button>
      <output aria-live="polite" aria-label={`Quantity of ${label}`} className="grid h-11 min-w-12 place-items-center border-y border-taupe-mid bg-paper px-2 font-semibold">
        {value}
      </output>
      <button type="button" aria-label={`Increase quantity of ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className={stepButton}>
        <Plus aria-hidden="true" size={16} />
      </button>
    </div>
  )
}
