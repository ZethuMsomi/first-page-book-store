import type { FormEvent } from 'react'
import { input, primaryButton, secondaryButton } from '../../components/common/styles'
import type { Category } from '../../types/book'
import { MAX_SEARCH_LENGTH } from '../../utils/catalogue'

interface FiltersProps {
  params: URLSearchParams
  categories: Category[]
  authors: string[]
  onApply: (next: URLSearchParams) => void
}

const FIELDS = ['q', 'category', 'author', 'min', 'max', 'trending', 'sort']

export default function Filters({ params, categories, authors, onApply }: FiltersProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next = new URLSearchParams()
    for (const name of FIELDS) {
      const value = data.get(name)
      if (typeof value === 'string' && value.trim()) next.set(name, value.trim())
    }
    onApply(next) // a new search always starts on page 1
  }

  // The inputs are "uncontrolled": the browser holds what is typed. The key rebuilds
  // the form when the URL changes, so it shows the filters in use.
  return (
    <form key={params.toString()} onSubmit={handleSubmit} className="grid gap-4">
      <label className="grid gap-1 text-sm font-medium">
        Search title or author
        <input name="q" type="search" maxLength={MAX_SEARCH_LENGTH} defaultValue={params.get('q') ?? ''} className={input} />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Category
        <select name="category" defaultValue={params.get('category') ?? ''} className={input}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Author
        <select name="author" defaultValue={params.get('author') ?? ''} className={input}>
          <option value="">All authors</option>
          {authors.map((author) => (
            <option key={author}>{author}</option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend className="mb-1 text-sm font-medium">Price in rand</legend>
        <div className="grid grid-cols-2 gap-3">
          {(['min', 'max'] as const).map((name) => (
            <label key={name} className="grid gap-1 text-sm">
              {name === 'min' ? 'Minimum' : 'Maximum'}
              <input name={name} type="number" min={0} max={999999} step="any" inputMode="decimal" defaultValue={params.get(name) ?? ''} className={input} />
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex min-h-11 items-center gap-3 text-sm font-medium">
        <input name="trending" type="checkbox" value="1" defaultChecked={params.get('trending') === '1'} className="size-5 accent-forest" />
        BookTok favourites only
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Sort by
        <select name="sort" defaultValue={params.get('sort') ?? 'newest'} className={input}>
          <option value="newest">Newest arrivals</option>
          <option value="title">Title, A to Z</option>
          <option value="price-asc">Price, low to high</option>
          <option value="price-desc">Price, high to low</option>
        </select>
      </label>
      <button type="submit" className={primaryButton}>Apply filters</button>
      <button type="button" onClick={() => onApply(new URLSearchParams())} className={secondaryButton}>
        Clear all
      </button>
    </form>
  )
}
