import { Link } from 'react-router'
import { collections } from '../../data/collections'
import { container } from '../common/styles'

// Uneven widths and alternating colours give an editorial layout.
const styles = [
  'md:col-span-3 bg-forest text-paper [--focus-ring:var(--color-paper)]',
  'md:col-span-2 bg-paper border border-taupe',
  'md:col-span-2 bg-paper border border-taupe',
  'md:col-span-3 bg-burgundy text-paper [--focus-ring:var(--color-paper)]',
]

export default function Collections() {
  return (
    <section aria-labelledby="collections-heading" className={`${container} mt-20`}>
      <h2 id="collections-heading" className="mb-8 text-3xl">
        Featured Collections
      </h2>
      <ul className="grid gap-4 md:grid-cols-5">
        {collections.map((collection, index) => (
          <li key={collection.id} className={`flex ${styles[index % styles.length]}`}>
            <Link to={`/books?category=${collection.categoryId}`} className="group flex min-h-48 w-full flex-col justify-end p-7">
              <h3 className="text-3xl group-hover:underline">{collection.title}</h3>
              <p className="mt-2">{collection.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
