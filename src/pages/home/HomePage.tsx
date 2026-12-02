import BookShelf from '../../components/books/BookShelf'
import { LoadError, Loading } from '../../components/common/StatusMessage'
import { container } from '../../components/common/styles'
import Collections from '../../components/home/Collections'
import EditorsPick from '../../components/home/EditorsPick'
import GenreIndex from '../../components/home/GenreIndex'
import Hero from '../../components/home/Hero'
import Newsletter from '../../components/home/Newsletter'
import { useAsync } from '../../hooks/useAsync'
import { getHomeData } from '../../services/bookService'

export default function HomePage() {
  const state = useAsync(getHomeData)

  if (state.status === 'loading') return <Loading />
  if (state.status === 'error') return <LoadError onRetry={state.retry} />

  const { featured, newArrivals, popular, trending, categories } = state.data
  const pick = featured[1] ?? featured[0]

  return (
    <>
      <title>First Page | Every story starts somewhere</title>
      <Hero books={featured} />
      <BookShelf title="Featured books" books={featured} />
      <BookShelf title="New arrivals" books={newArrivals} viewAllTo="/books?sort=newest" />
      <BookShelf title="BookTok favourites" books={trending} viewAllTo="/books?trending=1" />
      <Collections />
      <BookShelf title="Popular books" books={popular} viewAllTo="/books" />
      <section aria-labelledby="genres-heading" className={`${container} mt-20`}>
        <h2 id="genres-heading" className="mb-8 text-3xl">
          Browse by genre
        </h2>
        <GenreIndex categories={categories} />
      </section>
      {pick && <EditorsPick book={pick} />}
      <Newsletter />
    </>
  )
}
