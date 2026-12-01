import { Link } from 'react-router'
import type { Book } from '../../types/book'
import BookCover from '../books/BookCover'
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
          <p className="mt-2 text-taupe-dark">by {book.authors.join(' & ')}</p>
          <figure className="mt-6 border-l-4 border-burgundy pl-5">
            <blockquote className="font-display text-2xl italic sm:text-3xl">
              “{book.openingLine}”
            </blockquote>
            <figcaption className="mt-2 text-sm text-taupe-dark">The first line</figcaption>
          </figure>
          <p className="mt-6 max-w-prose">{book.description}</p>
          <Link to={`/books/${book.id}`} className={`${primaryButton} mt-6`}>
            Read more about this book
          </Link>
        </div>
      </div>
    </section>
  )
}
