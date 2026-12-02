// Downloads genuine cover images from Open Library into public/covers.
// Run on your own computer (needs internet):  npm run covers
// Already-downloaded covers are skipped. Commit the images afterwards, so the live
// site never depends on Open Library. Cover artwork belongs to its publishers.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { books } from '../src/data/books.ts'

const OUT = 'public/covers'
mkdirSync(OUT, { recursive: true })
const headers = { 'User-Agent': 'FirstPageDemo/1.0 (portfolio project)' }
const normalise = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function findCoverId(book) {
  const params = new URLSearchParams({
    title: book.title.split(':')[0],
    author: book.authors[0],
    limit: '10',
    fields: 'title,author_name,cover_i',
  })
  const response = await fetch(`https://openlibrary.org/search.json?${params}`, { headers })
  if (!response.ok) throw new Error(`search failed (${response.status})`)
  const { docs } = await response.json()
  const wanted = normalise(book.title.split(':')[0])
  const surname = normalise(book.authors[0]).split(' ').at(-1)
  return docs.find(
    (doc) =>
      doc.cover_i &&
      normalise(doc.title ?? '') === wanted &&
      (doc.author_name ?? []).some((name) => normalise(name).includes(surname)),
  )?.cover_i
}

const missing = []
for (const book of books) {
  const file = `${OUT}/${book.id}.jpg`
  if (existsSync(file)) continue
  try {
    const coverId = await findCoverId(book)
    if (!coverId) throw new Error('no matching cover found')
    const image = await fetch(`https://covers.openlibrary.org/b/id/${coverId}-L.jpg?default=false`, { headers })
    const bytes = Buffer.from(await image.arrayBuffer())
    if (!image.ok || !image.headers.get('content-type')?.startsWith('image/') || bytes.length < 5000) {
      throw new Error('image unavailable')
    }
    writeFileSync(file, bytes)
    console.log(`ok       ${book.title}`)
  } catch (error) {
    console.log(`MISSING  ${book.title}: ${error.message}`)
    missing.push(book.title)
  }
  await sleep(500)
}
console.log(`\nDone. ${missing.length} of ${books.length} covers missing (they show a placeholder).`)
