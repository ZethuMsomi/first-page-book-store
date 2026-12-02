import { Link } from 'react-router'
import type { Book } from '../../types/book'
import BookCover from '../books/BookCover'
import { formatAuthors } from '../../utils/format'
import { container, primaryButton } from '../common/styles'

export default function EditorsPick({ book }: { book: Book }) {
  return (
    <section aria-labelledby="pick-heading" className="mt-20 border-y border-taupe bg-paper py-14">
      <div className={`${container} grid items-center gap-10 md:grid-cols-[16rem_1fr]`}>
        <div className="mx-auto w-48 md:w-full">
          <BookCover book={book} />
        </div>
        <div>
          <h2 id="pick-heading" className="text-3xl">
            Editor's pick: {book.title}
          </h2>
          <p className="mt-2 text-taupe-dark">by {formatAuthors(book.authors)}</p>
          {book.series && (
            <p className="mt-4 font-display text-xl italic text-burgundy">
              {book.series.name}, book {book.series.number}
            </p>
          )}
          <p className="mt-6 max-w-prose">{book.description}</p>
          <Link to={`/books/${book.id}`} className={`${primaryButton} mt-6`}>
            Read more about this book
          </Link>
        </div>
      </div>
    </section>
  )
}
