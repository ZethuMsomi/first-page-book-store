import PageHeading from '../components/common/PageHeading'

export default function AboutPage() {
  return (
    <PageHeading title="About First Page">
      <p>
        First Page is a demonstration bookstore for South African readers, built as a software
        engineering portfolio project.
      </p>
      <p className="mt-3">The books are real, but prices and availability are simulated and nothing is for sale. Cover images come from Open Library and belong to their publishers.</p>
    </PageHeading>
  )
}
