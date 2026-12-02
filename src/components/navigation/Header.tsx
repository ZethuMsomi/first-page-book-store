import { ShoppingBag, User } from 'lucide-react'
import { Link, NavLink } from 'react-router'
import { useCart } from '../../context/CartContext'
import { container } from '../common/styles'
import { navLinks } from './links'
import MobileMenu from './MobileMenu'
import SearchForm from './SearchForm'

const iconLink = 'grid size-11 place-items-center hover:text-burgundy'

export default function Header() {
  const { count } = useCart()
  return (
    <header className="border-b border-taupe bg-paper">
      <div className={`${container} flex min-h-20 items-center gap-2 lg:gap-8`}>
        <Link to="/" className="mr-auto inline-flex min-h-11 items-center font-display text-2xl whitespace-nowrap lg:mr-0">
          First Page
        </Link>
        <nav aria-label="Main" className="mr-auto hidden lg:block">
          <ul className="flex gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className="inline-flex min-h-11 items-center border-b-2 border-transparent aria-[current=page]:border-burgundy"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden w-64 lg:block">
          <SearchForm />
        </div>
        <div className="flex">
          <Link to="/account" aria-label="Your account" className={iconLink}>
            <User aria-hidden="true" size={22} />
          </Link>
          <Link to="/cart" aria-label={`Your cart, ${count} ${count === 1 ? 'item' : 'items'}`} className={`${iconLink} relative`}>
            <ShoppingBag aria-hidden="true" size={22} />
            {count > 0 && (
              <span aria-hidden="true" className="absolute top-1 right-0 grid min-w-5 place-items-center rounded-full bg-burgundy px-1 text-xs font-semibold text-paper">
                {count}
              </span>
            )}
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
