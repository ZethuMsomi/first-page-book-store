import type { ReactNode } from 'react'
import { container } from './styles'

interface PageHeadingProps {
  title: string
  children?: ReactNode
}

/** Page title. React 19 moves the <title> element into the document head. */
export default function PageHeading({ title, children }: PageHeadingProps) {
  return (
    <header className={`${container} pt-10 sm:pt-16`}>
      <title>{`${title} | First Page`}</title>
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      {children && <div className="mt-4 max-w-prose text-taupe-dark">{children}</div>}
    </header>
  )
}
