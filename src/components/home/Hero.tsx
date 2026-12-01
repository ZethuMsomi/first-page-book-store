import { Link } from 'react-router'
import type { Book } from '../../types/book'
import BookCover from '../books/BookCover'
import { container, primaryButton, secondaryButton } from '../common/styles'

// Each cover gets its own tilt and height to look hand-arranged.
const placement = [
  'w-[32%]! -rotate-6 translate-y-2',
  'z-10 w-[40%]!',
  'w-[32%]! rotate-6 translate-y-2',
]

export default function Hero({ books }: { books: Book[] }) {
  return (
    <section className={`${container} grid items-center gap-12 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-20`}>
      <div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl">
          Every story starts <em className="text-burgundy">somewhere.</em>
        </h1>
        <p className="mt-6 max-w-md text-lg text-taupe-dark">
          Novels, ideas and first favourites, chosen for South African readers. Find the page where
          your next one begins.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/books" className={primaryButton}>
            Shop Books
          </Link>
          <Link to="/categories" className={secondaryButton}>
            Browse genres
          </Link>
        </div>
      </div>
      {/* The thick bottom border is the shelf the covers stand on. */}
      <div className="flex items-end justify-center border-b-8 border-forest px-4 pt-6">
        {books.slice(0, 3).map((book, index) => (
          <BookCover
            key={book.id}
            book={book}
            lazy={false}
            className={`-mx-2 ${placement[index]}`}
          />
        ))}
      </div>
    </section>
  )
}
