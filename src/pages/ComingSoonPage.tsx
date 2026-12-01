import { Link } from 'react-router'
import PageHeading from '../components/common/PageHeading'
import { primaryButton } from '../components/common/styles'

export default function ComingSoonPage({ title }: { title: string }) {
  return (
    <PageHeading title={title}>
      <p>This part of the shop is coming in a later stage.</p>
      <Link to="/books" className={`${primaryButton} mt-6`}>Browse books</Link>
    </PageHeading>
  )
}
