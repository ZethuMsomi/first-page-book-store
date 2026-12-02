import { Link } from 'react-router'
import type { Book } from '../../types/book'
import { formatAuthors, formatPrice, stockLabel } from '../../utils/format'
import BookCover from './BookCover'

export default function BookCard({ book }: { book: Book }) {
  return (
    <article className="group relative flex flex-col">
      <div className="bg-paper p-3 sm:p-5">
        <BookCover book={book} alt="" className="transition-transform group-hover:-translate-y-1" />
      </div>
      <h3 className="mt-3 text-lg">
        {/* after:inset-0 stretches the link over the card, with one tab stop. */}
        <Link to={`/books/${book.id}`} className="after:absolute after:inset-0 group-hover:underline">
          {book.title}
        </Link>
      </h3>
      <p className="text-sm text-taupe-dark">{formatAuthors(book.authors)}</p>
      <p className="mt-1 font-semibold">{formatPrice(book.priceCents)}</p>
      <p className={`text-sm ${book.stock > 5 ? 'text-forest' : 'text-burgundy'}`}>
        {stockLabel(book.stock)}
      </p>
    </article>
  )
}
