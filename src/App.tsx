// Temporary page for reviewing step 1. Step 2 replaces it with the real layout.

interface Swatch {
  name: string
  usage: string
  // Tailwind only generates classes it finds written out in full,
  // so we store 'bg-forest' rather than building `bg-${name}`.
  className: string
}

const swatches: Swatch[] = [
  { name: 'Ivory', usage: 'Page background', className: 'bg-ivory' },
  { name: 'Paper', usage: 'Surfaces', className: 'bg-paper' },
  { name: 'Forest', usage: 'Primary actions', className: 'bg-forest' },
  { name: 'Burgundy', usage: 'Accents', className: 'bg-burgundy' },
  { name: 'Ink', usage: 'Main text', className: 'bg-ink' },
  { name: 'Taupe', usage: 'Decoration', className: 'bg-taupe' },
  { name: 'Taupe mid', usage: 'Input borders', className: 'bg-taupe-mid' },
  { name: 'Taupe dark', usage: 'Secondary text', className: 'bg-taupe-dark' },
]

export default function App() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-20">
      <header>
        <p className="text-sm font-medium text-burgundy">Setup preview</p>
        <h1 className="mt-2 text-5xl sm:text-7xl">First Page</h1>
        <p className="mt-4 text-lg text-taupe-dark">
          Every story starts somewhere.
        </p>
      </header>

      <section aria-labelledby="colours-heading" className="mt-14">
        <h2 id="colours-heading" className="text-2xl sm:text-3xl">
          Colours
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {swatches.map((swatch) => (
            <li
              key={swatch.name}
              className="rounded-md border border-taupe bg-paper p-3 shadow-soft"
            >
              {/* Decorative colour block: hidden from screen readers. */}
              <div
                aria-hidden="true"
                className={`h-16 rounded-sm border border-taupe ${swatch.className}`}
              />
              <p className="mt-3 font-medium">{swatch.name}</p>
              <p className="text-sm text-taupe-dark">{swatch.usage}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="access-heading" className="mt-14">
        <h2 id="access-heading" className="text-2xl sm:text-3xl">
          Keyboard focus
        </h2>
        <p className="mt-3 max-w-prose">
          Press Tab to move between the field and the link. Each should show a
          green outline.
        </p>

        <div className="mt-6 max-w-sm">
          {/* htmlFor and id connect the label to the input. */}
          <label htmlFor="sample-name" className="block text-sm font-medium">
            Your name (sample field)
          </label>
          <input
            id="sample-name"
            type="text"
            autoComplete="name"
            className="mt-2 min-h-11 w-full rounded-sm border border-taupe-mid bg-paper px-3"
          />
        </div>

        <a
          href="#colours-heading"
          className="mt-6 inline-flex min-h-11 items-center rounded-sm bg-forest px-6 font-medium text-paper transition-colors hover:bg-ink"
        >
          Back to colours
        </a>
      </section>
    </main>
  )
}
