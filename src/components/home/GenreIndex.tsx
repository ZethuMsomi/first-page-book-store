import { Link } from 'react-router'
import type { Category } from '../../types/book'

export default function GenreIndex({ categories }: { categories: Category[] }) {
  return (
    <ul className="grid border-t border-taupe sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
      {categories.map((category) => (
        <li key={category.id} className="border-b border-taupe">
          <Link to={`/books?category=${category.id}`} className="group block py-5">
            <span className="font-display text-xl group-hover:text-burgundy group-hover:underline">
              {category.name}
            </span>
            <span className="block text-sm text-taupe-dark">{category.blurb}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
