// Creates the mock books and their original SVG covers.
// Run with: node scripts/generate-data.mjs
import { mkdirSync, writeFileSync } from 'node:fs'

const categories = [
  ['fiction', 'Fiction', 'Stories that stay with you'],
  ['non-fiction', 'Non-fiction', 'The real world, closely observed'],
  ['romance', 'Romance', 'Hearts, risked and won'],
  ['mystery-thriller', 'Mystery and thriller', 'Read with the lights on'],
  ['fantasy-sci-fi', 'Fantasy and science fiction', 'Other worlds, other rules'],
  ['biography-memoir', 'Biography and memoir', 'Lives in their own words'],
  ['business-self-development', 'Business and self-development', 'Practical ideas for work and life'],
  ['academic-educational', 'Academic and educational', 'For study and teaching'],
  ['children', "Children's books", 'First favourites'],
  ['african-literature', 'African literature', 'Voices from across the continent'],
  ['history-politics', 'History and politics', 'How we got here'],
].map(([id, name, blurb]) => ({ id, name, blurb }))

// id, title, authors, categories, price (rand), stock, date, popularity, featured, publisher,
// cover [background, text, accent, motif], opening line, description
const rows = [
  ['the-salt-road-home', 'The Salt Road Home', ['Naledi Mokwena'], ['african-literature', 'fiction'], 285, 14, '2026-10-06', 95, true, 'Lantern & Reed',
    ['#783d48', '#fffefb', '#e0b476', 'sun'], 'My grandmother measured every distance in the number of songs it took to walk it.',
    'After fifteen years in the city, Dineo returns to the salt pans of her childhood to settle a family debt, and finds that the village has been keeping an account of its own.'],
  ['a-quiet-kind-of-weather', 'A Quiet Kind of Weather', ['Thomas Adair'], ['fiction'], 260, 9, '2026-08-18', 72, false, 'Harbour Street Press',
    ['#35505c', '#fffefb', '#c9d6cf', 'waves'], 'The forecast promised nothing, and for once it was right.',
    'Over one windless summer in a small coastal town, a retired meteorologist and his new neighbour learn how much can change while nothing seems to happen.'],
  ['letters-from-the-fig-tree', 'Letters from the Fig Tree', ['Amara Obi', 'Lindiwe Dube'], ['romance', 'african-literature'], 240, 4, '2026-11-03', 88, true, 'Lantern & Reed',
    ['#e9ddc8', '#294638', '#a8563f', 'leaf'], 'The first letter was not meant for me, which is why I answered it.',
    'A misdelivered note begins a year of letters between two strangers in Lagos and Durban who agree on one rule: no photographs.'],
  ['the-ninth-platform', 'The Ninth Platform', ['R. K. Naidoo'], ['mystery-thriller'], 275, 21, '2026-09-22', 90, true, 'Blue Door Books',
    ['#292823', '#f8f5ef', '#c58a3d', 'lines'], 'The station has eight platforms, so I knew the caller was either lying or in very serious trouble.',
    'A night-shift signal operator takes a call that should be impossible, and has until the first morning train to work out where it came from.'],
  ['ashes-of-the-glass-city', 'Ashes of the Glass City', ['Imogen Vale'], ['fantasy-sci-fi'], 320, 0, '2026-04-14', 81, false, 'Northlight',
    ['#2f2a4a', '#fffefb', '#8fb8b2', 'peaks'], 'Nobody in Vitrine was permitted to throw stones, or to own one.',
    'In a city built entirely of glass, an apprentice mender discovers a crack that is spreading on purpose.'],
  ['the-long-table', 'The Long Table', ['Farah Ismail'], ['biography-memoir', 'non-fiction'], 310, 7, '2026-07-07', 67, false, 'Harbour Street Press',
    ['#f1e6d6', '#783d48', '#294638', 'sun'], 'In our house, you could be forgiven for anything except arriving after the food.',
    'A memoir of three generations, one Cape Town kitchen and the arguments, recipes and reconciliations that happened around its table.'],
  ['small-steady-work', 'Small, Steady Work', ['Sipho Khumalo'], ['business-self-development'], 229, 32, '2026-05-19', 84, false, 'Ledger House',
    ['#294638', '#fffefb', '#d9c38f', 'steps'], 'Most of what you are proud of was built on days you do not remember.',
    'A practical guide to making progress on long projects through modest routines, honest reviews and rest.'],
  ['the-living-classroom', 'The Living Classroom', ['Dr Anika van Wyk'], ['academic-educational'], 465, 5, '2026-01-27', 40, false, 'Quill Academic',
    ['#d8e2dc', '#292823', '#35505c', 'steps'], 'Every lesson plan is a hypothesis.',
    'An introduction to teaching practice for education students, with classroom case studies, reflection questions and planning templates.'],
  ['zola-and-the-paper-moon', 'Zola and the Paper Moon', ['Kagiso Molefe'], ['children'], 165, 18, '2026-10-27', 78, false, 'Little Lamp',
    ['#1f3a5f', '#fffefb', '#f2cd6b', 'moon'], 'On Tuesday night, Zola noticed that the moon was missing.',
    'Armed with scissors, glue and one very patient cat, Zola sets out to put the night sky right. A picture story for ages four to seven.'],
  ['the-river-remembers', 'The River Remembers', ['Michael Botha'], ['history-politics', 'non-fiction'], 345, 11, '2026-03-10', 59, false, 'Ledger House',
    ['#6b4f3a', '#fffefb', '#c9d6cf', 'waves'], 'A river is a poor border and an excellent witness.',
    'A history of one imagined river valley that shows how to read land, water rights and public memory from the ground up.'],
  ['field-notes-for-the-curious', 'Field Notes for the Curious', ['Priya Pillay'], ['non-fiction'], 198, 25, '2026-11-17', 70, true, 'Northlight',
    ['#c9d6cf', '#294638', '#783d48', 'leaf'], 'Start with whatever is closest to your left shoe.',
    'Forty short essays on paying attention, from pavement lichen to the arithmetic of bird flocks.'],
  ['when-the-jacarandas-fall', 'When the Jacarandas Fall', ['Lindiwe Dube'], ['romance', 'fiction'], 220, 2, '2026-06-02', 76, false, 'Blue Door Books',
    ['#6d5a8c', '#fffefb', '#f1d9e0', 'moon'], 'Pretoria turns purple in October, and I make poor decisions.',
    'Two rival florists are hired for the same wedding and given three weeks to agree on a single bouquet.'],
]

/** Builds a placeholder ISBN-13 with a correct check digit. Not a registered ISBN. */
function demoIsbn(n) {
  const body = `978000000${String(n).padStart(3, '0')}`
  const sum = [...body].reduce((t, d, i) => t + Number(d) * (i % 2 ? 3 : 1), 0)
  return body + ((10 - (sum % 10)) % 10)
}

const escapeXml = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function wrap(text, max) {
  const lines = ['']
  for (const word of text.split(' ')) {
    const next = `${lines.at(-1)} ${word}`.trim()
    if (next.length <= max || !lines.at(-1)) lines[lines.length - 1] = next
    else lines.push(word)
  }
  return lines
}

const motifs = {
  sun: (c) => `<circle cx="200" cy="395" r="95" fill="${c}"/><path d="M0 420h400v180H0z" fill="${c}" opacity=".35"/>`,
  waves: (c) => [0, 1, 2, 3, 4].map((i) => `<path d="M-20 ${330 + i * 34}q55-34 110 0t110 0t110 0t110 0" fill="none" stroke="${c}" stroke-width="7"/>`).join(''),
  leaf: (c) => `<path d="M200 480C90 430 105 320 200 270c95 50 110 160 0 210z" fill="${c}"/><path d="M200 300v205" stroke="${c}" stroke-width="5"/>`,
  lines: (c) => [0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M200 270L${20 + i * 60} 500" stroke="${c}" stroke-width="4"/>`).join(''),
  peaks: (c) => `<path d="M40 495l90-190 45 90 50-135 135 235z" fill="${c}"/>`,
  steps: (c) => [0, 1, 2, 3, 4].map((i) => `<rect x="${70 + i * 54}" y="${450 - i * 42}" width="40" height="${45 + i * 42}" fill="${c}"/>`).join(''),
  moon: (c) => `<circle cx="200" cy="380" r="90" fill="${c}"/><circle cx="238" cy="352" r="78" fill="BG"/>`,
}

mkdirSync('public/covers', { recursive: true })
const books = rows.map(([id, title, authors, categoryIds, rand, stock, publishedOn, popularity, featured, publisher, [bg, fg, accent, motif], openingLine, description], i) => {
  const text = (value, y, size) =>
    `<text x="200" y="${y}" font-size="${size}" text-anchor="middle" fill="${fg}" font-family="Georgia, 'Times New Roman', serif">${escapeXml(value)}</text>`
  const titleLines = wrap(title, 14)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600">
<rect width="400" height="600" fill="${bg}"/>
<rect x="18" y="18" width="364" height="564" fill="none" stroke="${accent}" stroke-width="2"/>
${titleLines.map((line, n) => text(line, 90 + n * 50, 40)).join('\n')}
${motifs[motif](accent).replace('BG', bg)}
${text(authors.join(' & '), 550, 21)}
</svg>
`
  writeFileSync(`public/covers/${id}.svg`, svg)
  return { id, title, authors, description, openingLine, isbn: demoIsbn(i + 1), publisher, publishedOn, categoryIds, priceCents: rand * 100, stock, popularity, featured, coverUrl: `/covers/${id}.svg` }
})

const header = '// Generated by scripts/generate-data.mjs. All books, people and publishers are invented.\n'
writeFileSync('src/data/books.ts', `${header}import type { Book } from '../types/book'\n\nexport const books: Book[] = ${JSON.stringify(books, null, 2)}\n`)
writeFileSync('src/data/categories.ts', `${header}import type { Category } from '../types/book'\n\nexport const categories: Category[] = ${JSON.stringify(categories, null, 2)}\n`)
console.log(`${books.length} books, ${categories.length} categories`)
