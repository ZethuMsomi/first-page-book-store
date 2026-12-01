import { useCallback, useState } from 'react'
import { useSearchParams } from 'react-router'
import BookGrid from '../../components/books/BookGrid'
import PageHeading from '../../components/common/PageHeading'
import { LoadError, Loading } from '../../components/common/StatusMessage'
import { container, secondaryButton } from '../../components/common/styles'
import { useAsync } from '../../hooks/useAsync'
import { getFilterOptions, searchBooks } from '../../services/bookService'
import { parseQuery } from '../../utils/catalogue'
import Filters from './Filters'

export default function CataloguePage() {
  // The URL holds the filter state, so results can be bookmarked and shared,
  // and the browser's Back button works.
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const queryString = params.toString()

  const load = useCallback(
    () => searchBooks(parseQuery(new URLSearchParams(queryString))),
    [queryString],
  )
  const results = useAsync(load)
  const options = useAsync(getFilterOptions)

  function goToPage(page: number) {
    const next = new URLSearchParams(params)
    next.set('page', String(page))
    setParams(next)
    window.scrollTo({ top: 0 })
  }

  return (
    <>
      <PageHeading title="Browse Books">
        <p>Search the shelves, or narrow them by genre, author and price.</p>
      </PageHeading>
      <div className={`${container} mt-8 grid items-start gap-8 lg:grid-cols-[16rem_1fr]`}>
        <div>
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="filters"
            onClick={() => setFiltersOpen((open) => !open)}
            className={`${secondaryButton} w-full lg:hidden`}
          >
            {filtersOpen ? 'Hide search and filters' : 'Show search and filters'}
          </button>
          <div id="filters" className={`${filtersOpen ? 'mt-4 block' : 'hidden'} lg:mt-0 lg:block`}>
            {options.status === 'success' && (
              <Filters
                params={params}
                {...options.data}
                onApply={(next) => {
                  setParams(next)
                  setFiltersOpen(false)
                }}
              />
            )}
            {options.status === 'error' && <LoadError onRetry={options.retry} />}
          </div>
        </div>

        <section aria-labelledby="results-heading">
          <h2 id="results-heading" className="sr-only">Results</h2>
          {results.status === 'loading' && <Loading />}
          {results.status === 'error' && <LoadError onRetry={results.retry} />}
          {results.status === 'success' && (
            <>
              <p role="status" className="mb-4 text-sm text-taupe-dark">
                {results.data.totalItems} {results.data.totalItems === 1 ? 'book' : 'books'} found
              </p>
              {results.data.totalItems === 0 ? (
                <p>No books match those filters. Try a shorter search or clear the filters.</p>
              ) : (
                <BookGrid books={results.data.items} className="md:grid-cols-3 xl:grid-cols-4" />
              )}
              {results.data.totalPages > 1 && (
                <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-4">
                  <button type="button" disabled={results.data.page === 1} onClick={() => goToPage(results.data.page - 1)} className={`${secondaryButton} disabled:pointer-events-none disabled:opacity-40`}>
                    Previous
                  </button>
                  <span className="text-sm">Page {results.data.page} of {results.data.totalPages}</span>
                  <button type="button" disabled={results.data.page === results.data.totalPages} onClick={() => goToPage(results.data.page + 1)} className={`${secondaryButton} disabled:pointer-events-none disabled:opacity-40`}>
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      </div>
    </>
  )
}
