import { useState } from 'react'
import type { Book } from '../../types/book'
import { formatAuthors } from '../../utils/format'

interface BookCoverProps {
  book: Book
  /** Use an empty string when the title is already written beside the image. */
  alt?: string
  className?: string
  lazy?: boolean
}

export default function BookCover({ book, alt, className = '', lazy = true }: BookCoverProps) {
  const [failed, setFailed] = useState(false)
  const description = alt ?? `Cover of ${book.title} by ${formatAuthors(book.authors)}`

  // If the image file is missing, show a plain typographic placeholder instead of a broken icon.
  if (failed) {
    return (
      <div
        role={description ? 'img' : undefined}
        aria-label={description || undefined}
        aria-hidden={description ? undefined : true}
        className={`flex aspect-2/3 w-full flex-col items-center justify-between border border-taupe bg-ivory p-4 text-center shadow-soft ${className}`}
      >
        <span className="font-display text-base leading-tight sm:text-lg">{book.title}</span>
        <span className="text-xs text-taupe-dark">{formatAuthors(book.authors)}</span>
      </div>
    )
  }

  return (
    <img
      src={book.coverUrl}
      alt={description}
      width={400}
      height={600}
      loading={lazy ? 'lazy' : 'eager'}
      onError={() => setFailed(true)}
      className={`aspect-2/3 h-auto w-full object-cover shadow-soft ${className}`}
    />
  )
}
