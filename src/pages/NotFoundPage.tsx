import { Link } from 'react-router'
import PageHeading from '../components/common/PageHeading'
import { primaryButton } from '../components/common/styles'

export default function NotFoundPage() {
  return (
    <PageHeading title="Page not found">
      <p>We could not find that page on our shelves.</p>
      <Link to="/books" className={`${primaryButton} mt-6`}>Browse books</Link>
    </PageHeading>
  )
}
