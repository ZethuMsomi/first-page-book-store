import type { Book } from '../../types/book'
import BookCard from './BookCard'

export default function BookGrid({ books, className = 'md:grid-cols-4' }: { books: Book[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 ${className}`}>
      {books.map((book) => (
        <li key={book.id}>
          <BookCard book={book} />
        </li>
      ))}
    </ul>
  )
}
