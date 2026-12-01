import { useId } from 'react'
import { Link } from 'react-router'
import type { Book } from '../../types/book'
import { container, textLink } from '../common/styles'
import BookGrid from './BookGrid'

interface BookShelfProps {
  title: string
  books: Book[]
  viewAllTo?: string
}

/** A titled row of books, reused for Featured, New Arrivals, Popular and Related. */
export default function BookShelf({ title, books, viewAllTo }: BookShelfProps) {
  const headingId = useId()
  return (
    <section aria-labelledby={headingId} className={`${container} mt-20`}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-2 border-b border-taupe pb-3">
        <h2 id={headingId} className="text-3xl">
          {title}
        </h2>
        {viewAllTo && (
          <Link to={viewAllTo} className={textLink}>
            View all<span className="sr-only"> {title}</span>
          </Link>
        )}
      </div>
      <BookGrid books={books} />
    </section>
  )
}
