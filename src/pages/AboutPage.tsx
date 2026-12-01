import PageHeading from '../components/common/PageHeading'

export default function AboutPage() {
  return (
    <PageHeading title="About First Page">
      <p>
        First Page is a demonstration bookstore for South African readers, built as a software
        engineering portfolio project.
      </p>
      <p className="mt-3">All books, authors, publishers and prices shown are invented.</p>
    </PageHeading>
  )
}
