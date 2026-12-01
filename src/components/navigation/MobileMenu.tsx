import { Menu, X } from 'lucide-react'
import { useRef } from 'react'
import { NavLink } from 'react-router'
import { navLinks } from './links'
import SearchForm from './SearchForm'

/**
 * Uses the native <dialog> element. showModal() gives us focus trapping,
 * Escape to close and focus return without any extra library.
 */
export default function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const close = () => dialogRef.current?.close()

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="grid size-11 place-items-center"
      >
        <Menu aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,90vw)] bg-paper p-5 text-ink backdrop:bg-ink/50"
      >
        <button type="button" aria-label="Close menu" onClick={close} className="ml-auto grid size-11 place-items-center">
          <X aria-hidden="true" />
        </button>
        <nav aria-label="Mobile">
          <ul className="my-4 divide-y divide-taupe">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={close}
                  className="block py-4 font-display text-2xl aria-[current=page]:text-burgundy"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <SearchForm onSearch={close} />
      </dialog>
    </div>
  )
}
