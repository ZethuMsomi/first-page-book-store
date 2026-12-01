import type { Book } from '../../types/book'

interface BookCoverProps {
  book: Book
  /** Use an empty string when the title is already written beside the image. */
  alt?: string
  className?: string
  lazy?: boolean
}

export default function BookCover({ book, alt, className = '', lazy = true }: BookCoverProps) {
  return (
    <img
      src={book.coverUrl}
      alt={alt ?? `Cover of ${book.title} by ${book.authors.join(' and ')}`}
      width={400}
      height={600}
      loading={lazy ? 'lazy' : 'eager'}
      className={`aspect-2/3 h-auto w-full shadow-soft ${className}`}
    />
  )
}
