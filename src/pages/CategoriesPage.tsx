import PageHeading from '../components/common/PageHeading'
import { container } from '../components/common/styles'
import GenreIndex from '../components/home/GenreIndex'
import { LoadError, Loading } from '../components/common/StatusMessage'
import { useAsync } from '../hooks/useAsync'
import { getFilterOptions } from '../services/bookService'

export default function CategoriesPage() {
  const state = useAsync(getFilterOptions)
  return (
    <>
      <PageHeading title="Categories">
        <p>Choose a shelf to start from.</p>
      </PageHeading>
      {state.status === 'loading' && <Loading />}
      {state.status === 'error' && <LoadError onRetry={state.retry} />}
      {state.status === 'success' && (
        <div className={`${container} mt-10`}>
          <GenreIndex categories={state.data.categories} />
        </div>
      )}
    </>
  )
}
