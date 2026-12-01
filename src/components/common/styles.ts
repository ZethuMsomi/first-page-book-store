// Shared class names, so buttons and page widths stay consistent.
export const container = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

const button =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border px-6 text-sm font-semibold transition-colors'

export const primaryButton = `${button} border-forest bg-forest text-paper hover:border-ink hover:bg-ink`
export const secondaryButton = `${button} border-forest text-forest hover:bg-forest hover:text-paper`

export const input = 'min-h-11 w-full rounded-sm border border-taupe-mid bg-paper px-3 text-base'
export const textLink =
  'inline-flex min-h-11 items-center text-sm font-semibold text-forest underline underline-offset-4 hover:text-burgundy'
