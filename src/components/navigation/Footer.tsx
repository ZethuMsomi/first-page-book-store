import { Link } from 'react-router'
import { container } from '../common/styles'
import { navLinks } from './links'

export default function Footer() {
  return (
    // The focus ring turns light here so it stays visible on the dark background.
    <footer className="mt-20 bg-ink py-12 text-paper [--focus-ring:var(--color-paper)]">
      <div className={`${container} grid gap-10 md:grid-cols-3`}>
        <div>
          <p className="font-display text-3xl">First Page</p>
          <p className="mt-2">Every story starts somewhere.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-lg">Explore</h2>
          <ul className="mt-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-lg">Contact</h2>
          <p className="mt-3">Email, telephone and address: to be confirmed.</p>
          <p className="mt-3">Social media: Instagram, Facebook and X pages coming soon.</p>
        </div>
      </div>
      <p className={`${container} mt-10 text-sm`}>
        A portfolio demonstration. Books, authors and publishers are invented; nothing is for sale.
      </p>
    </footer>
  )
}
