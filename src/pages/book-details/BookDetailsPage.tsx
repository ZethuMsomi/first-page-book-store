import { useCallback } from 'react'
import { Link, useParams } from 'react-router'
import BookCover from '../../components/books/BookCover'
import BookShelf from '../../components/books/BookShelf'
import AddToCart from '../../components/cart/AddToCart'
import { LoadError, Loading } from '../../components/common/StatusMessage'
import { container, textLink } from '../../components/common/styles'
import { useAsync } from '../../hooks/useAsync'
import { getBookDetails } from '../../services/bookService'
import { formatAuthors, formatPrice, stockLabel } from '../../utils/format'
import NotFoundPage from '../NotFoundPage'

const row = 'grid gap-1 py-3 sm:grid-cols-[10rem_1fr]'

export default function BookDetailsPage() {
  const { bookId = '' } = useParams()
  const load = useCallback(() => getBookDetails(bookId), [bookId])
  const state = useAsync(load)

  if (state.status === 'loading') return <Loading />
  if (state.status === 'error') return <LoadError onRetry={state.retry} />
  if (!state.data) return <NotFoundPage />

  const { book, categories, related } = state.data

  return (
    <>
      <title>{`${book.title} | First Page`}</title>
      <article className={`${container} grid gap-10 pt-8 md:grid-cols-[2fr_3fr] lg:gap-16 lg:pt-14`}>
        <div className="self-start bg-paper p-6 sm:p-10">
          <div className="mx-auto max-w-xs">
            <BookCover book={book} lazy={false} />
          </div>
        </div>
        <div>
          <Link to="/books" className={textLink}>Back to all books</Link>
          <h1 className="mt-2 text-4xl sm:text-5xl">{book.title}</h1>
          <p className="mt-3 text-lg text-taupe-dark">by {formatAuthors(book.authors)}</p>
          <p className="mt-6 text-3xl font-semibold">{formatPrice(book.priceCents)}</p>
          <p className={book.stock > 5 ? 'text-forest' : 'text-burgundy'}>{stockLabel(book.stock)}</p>
          <p className="text-sm text-taupe-dark">Simulated price and availability.</p>
          <AddToCart book={book} />
          <h2 className="mt-8 text-2xl">About this book</h2>
          {/* Rendered as text. React escapes it, so markup cannot execute. */}
          <p className="mt-3 max-w-prose">{book.description}</p>
          <h2 className="mt-8 text-2xl">Details</h2>
          <dl className="mt-3 divide-y divide-taupe border-y border-taupe">
            <div className={row}>
              <dt className="text-sm text-taupe-dark">{book.authors.length > 1 ? 'Authors' : 'Author'}</dt>
              <dd>{book.authors.join(', ')}</dd>
            </div>
            {book.series && (
              <div className={row}>
                <dt className="text-sm text-taupe-dark">Series</dt>
                <dd>{book.series.name}, book {book.series.number}</dd>
              </div>
            )}
            <div className={row}>
              <dt className="text-sm text-taupe-dark">Categories</dt>
              <dd className="flex flex-wrap gap-x-4">
                {categories.map((category) => (
                  <Link key={category.id} to={`/books?category=${category.id}`} className={textLink}>{category.name}</Link>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </article>
      {related.length > 0 && <BookShelf title="Related books" books={related} />}
    </>
  )
}
