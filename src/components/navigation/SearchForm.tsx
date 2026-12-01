import { Search } from 'lucide-react'
import { useId, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { MAX_SEARCH_LENGTH } from '../../utils/catalogue'
import { input, primaryButton } from '../common/styles'

export default function SearchForm({ onSearch }: { onSearch?: () => void }) {
  const navigate = useNavigate()
  const id = useId() // unique id, because this form appears more than once

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('q')
    const query = typeof value === 'string' ? value.trim() : ''
    // URLSearchParams encodes the text safely for use in a URL.
    navigate(`/books?${new URLSearchParams(query ? { q: query } : {})}`)
    onSearch?.()
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="flex gap-2">
      <label htmlFor={id} className="sr-only">
        Search by title or author
      </label>
      <input
        id={id}
        name="q"
        type="search"
        maxLength={MAX_SEARCH_LENGTH}
        placeholder="Title or author"
        className={input}
      />
      <button type="submit" aria-label="Search" className={`${primaryButton} px-3`}>
        <Search aria-hidden="true" size={18} />
      </button>
    </form>
  )
}
