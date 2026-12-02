// Real, published books. Titles, authors, series and genres are factual.
// Prices, stock, popularity and "added" dates are SIMULATED for the demonstration.
// Descriptions are short summaries written for this project.
import type { Book } from '../types/book'

type Entry = Omit<Book, 'coverUrl'>

const entries: Entry[] = [
  // The Empyrean
  { id: 'fourth-wing', title: 'Fourth Wing', authors: ['Rebecca Yarros'], categoryIds: ['fantasy-sci-fi', 'romance'], priceCents: 32900, stock: 24, popularity: 99, featured: true, trending: true, addedOn: '2026-09-01', series: { name: 'The Empyrean', number: 1 },
    description: 'Violet Sorrengail is forced into the deadly war college for dragon riders, where only the strongest survive.' },
  { id: 'iron-flame', title: 'Iron Flame', authors: ['Rebecca Yarros'], categoryIds: ['fantasy-sci-fi', 'romance'], priceCents: 33900, stock: 18, popularity: 96, featured: false, trending: true, addedOn: '2026-09-02', series: { name: 'The Empyrean', number: 2 },
    description: 'The second book in The Empyrean series, continuing Violet’s story at Basgiath War College.' },
  { id: 'onyx-storm', title: 'Onyx Storm', authors: ['Rebecca Yarros'], categoryIds: ['fantasy-sci-fi', 'romance'], priceCents: 34900, stock: 12, popularity: 97, featured: false, trending: true, addedOn: '2026-11-20', series: { name: 'The Empyrean', number: 3 },
    description: 'The third book in The Empyrean series.' },
  // Boys of Tommen
  { id: 'binding-13', title: 'Binding 13', authors: ['Chloe Walsh'], categoryIds: ['romance'], priceCents: 29900, stock: 20, popularity: 92, featured: false, trending: true, addedOn: '2026-08-10', series: { name: 'Boys of Tommen', number: 1 },
    description: 'The first book in the Boys of Tommen series, a contemporary romance set in the world of Irish schoolboy rugby.' },
  { id: 'keeping-13', title: 'Keeping 13', authors: ['Chloe Walsh'], categoryIds: ['romance'], priceCents: 29900, stock: 15, popularity: 90, featured: false, trending: true, addedOn: '2026-08-11', series: { name: 'Boys of Tommen', number: 2 },
    description: 'The second book in the Boys of Tommen contemporary romance series by Chloe Walsh.' },
  { id: 'saving-6', title: 'Saving 6', authors: ['Chloe Walsh'], categoryIds: ['romance'], priceCents: 29900, stock: 9, popularity: 85, featured: false, trending: true, addedOn: '2026-08-12', series: { name: 'Boys of Tommen', number: 3 },
    description: 'The third book in the Boys of Tommen contemporary romance series by Chloe Walsh.' },
  { id: 'redeeming-6', title: 'Redeeming 6', authors: ['Chloe Walsh'], categoryIds: ['romance'], priceCents: 29900, stock: 4, popularity: 84, featured: false, trending: true, addedOn: '2026-08-13', series: { name: 'Boys of Tommen', number: 4 },
    description: 'The fourth book in the Boys of Tommen contemporary romance series by Chloe Walsh.' },
  { id: 'taming-7', title: 'Taming 7', authors: ['Chloe Walsh'], categoryIds: ['romance'], priceCents: 29900, stock: 11, popularity: 80, featured: false, trending: false, addedOn: '2026-08-14', series: { name: 'Boys of Tommen', number: 5 },
    description: 'The fifth book in the Boys of Tommen contemporary romance series by Chloe Walsh.' },
  { id: 'releasing-10', title: 'Releasing 10', authors: ['Chloe Walsh'], categoryIds: ['romance'], priceCents: 31900, stock: 0, popularity: 78, featured: false, trending: false, addedOn: '2026-10-05', series: { name: 'Boys of Tommen', number: 6 },
    description: 'The sixth book in the Boys of Tommen contemporary romance series by Chloe Walsh.' },
  // Romance and romantasy
  { id: 'a-court-of-thorns-and-roses', title: 'A Court of Thorns and Roses', authors: ['Sarah J. Maas'], categoryIds: ['fantasy-sci-fi', 'romance'], priceCents: 29500, stock: 30, popularity: 94, featured: false, trending: true, addedOn: '2026-07-15', series: { name: 'A Court of Thorns and Roses', number: 1 },
    description: 'After killing a wolf in the woods, huntress Feyre is taken to a faerie land, where she finds that her captor is more than he seems.' },
  { id: 'powerless', title: 'Powerless', authors: ['Lauren Roberts'], categoryIds: ['fantasy-sci-fi', 'young-adult', 'romance'], priceCents: 28900, stock: 16, popularity: 91, featured: false, trending: true, addedOn: '2026-06-20', series: { name: 'Powerless', number: 1 },
    description: 'In a kingdom where the powerful rule, a girl born without powers must hide among them to survive.' },
  { id: 'heated-rivalry', title: 'Heated Rivalry', authors: ['Rachel Reid'], categoryIds: ['romance'], priceCents: 26900, stock: 22, popularity: 93, featured: false, trending: true, addedOn: '2026-11-25', series: { name: 'Game Changers', number: 2 },
    description: 'Hockey rivals Shane Hollander and Ilya Rozanov begin a secret relationship that neither of them expected.' },
  { id: 'icebreaker', title: 'Icebreaker', authors: ['Hannah Grace'], categoryIds: ['romance'], priceCents: 27900, stock: 14, popularity: 88, featured: false, trending: true, addedOn: '2026-05-18', series: { name: 'Maple Hills', number: 1 },
    description: 'A college romance between a figure skater and a hockey captain who are forced to share the rink.' },
  { id: 'the-seven-husbands-of-evelyn-hugo', title: 'The Seven Husbands of Evelyn Hugo', authors: ['Taylor Jenkins Reid'], categoryIds: ['fiction', 'romance'], priceCents: 28500, stock: 27, popularity: 95, featured: true, trending: true, addedOn: '2026-04-02',
    description: 'Reclusive Hollywood icon Evelyn Hugo chooses an unknown journalist to write the story of her glamorous and scandalous life.' },
  { id: 'the-song-of-achilles', title: 'The Song of Achilles', authors: ['Madeline Miller'], categoryIds: ['fiction', 'romance', 'fantasy-sci-fi'], priceCents: 27500, stock: 19, popularity: 89, featured: true, trending: true, addedOn: '2026-03-12',
    description: 'A retelling of the Trojan War, seen through the eyes of Patroclus and his bond with the hero Achilles.' },
  // Contemporary fiction
  { id: 'normal-people', title: 'Normal People', authors: ['Sally Rooney'], categoryIds: ['fiction'], priceCents: 25900, stock: 17, popularity: 74, featured: false, trending: false, addedOn: '2026-02-14',
    description: 'Connell and Marianne grow up in the same small Irish town and spend years drawn together and apart.' },
  { id: 'where-the-crawdads-sing', title: 'Where the Crawdads Sing', authors: ['Delia Owens'], categoryIds: ['fiction', 'mystery-thriller'], priceCents: 26500, stock: 21, popularity: 82, featured: false, trending: false, addedOn: '2026-01-20',
    description: 'A girl raised alone in the North Carolina marshes becomes the main suspect when a local man is found dead.' },
  { id: 'the-midnight-library', title: 'The Midnight Library', authors: ['Matt Haig'], categoryIds: ['fiction'], priceCents: 24900, stock: 26, popularity: 79, featured: false, trending: false, addedOn: '2026-02-03',
    description: 'Between life and death, Nora Seed finds a library of books, each one a different life she might have lived.' },
  // Thrillers and mystery
  { id: 'verity', title: 'Verity', authors: ['Colleen Hoover'], categoryIds: ['mystery-thriller', 'romance'], priceCents: 27900, stock: 23, popularity: 98, featured: false, trending: true, addedOn: '2026-05-05',
    description: 'A struggling writer is hired to finish a bestselling author’s series and discovers a disturbing hidden manuscript.' },
  { id: 'gone-girl', title: 'Gone Girl', authors: ['Gillian Flynn'], categoryIds: ['mystery-thriller'], priceCents: 26900, stock: 13, popularity: 77, featured: false, trending: false, addedOn: '2026-03-30',
    description: 'On their fifth wedding anniversary, Amy Dunne disappears, and suspicion falls on her husband.' },
  { id: 'the-thursday-murder-club', title: 'The Thursday Murder Club', authors: ['Richard Osman'], categoryIds: ['mystery-thriller'], priceCents: 25500, stock: 28, popularity: 75, featured: false, trending: false, addedOn: '2026-04-22', series: { name: 'The Thursday Murder Club', number: 1 },
    description: 'Four retirees in a peaceful retirement village meet weekly to investigate cold cases, until a real murder happens.' },
  { id: 'the-silent-patient', title: 'The Silent Patient', authors: ['Alex Michaelides'], categoryIds: ['mystery-thriller'], priceCents: 25900, stock: 3, popularity: 76, featured: false, trending: false, addedOn: '2026-01-08',
    description: 'Alicia Berenson shoots her husband and then never speaks again, and a psychotherapist becomes determined to understand why.' },
  { id: 'and-then-there-were-none', title: 'And Then There Were None', authors: ['Agatha Christie'], categoryIds: ['mystery-thriller'], priceCents: 19900, stock: 25, popularity: 70, featured: false, trending: false, addedOn: '2025-12-10',
    description: 'Ten strangers are invited to an island, and one by one they begin to die.' },
  // Young adult
  { id: 'the-hunger-games', title: 'The Hunger Games', authors: ['Suzanne Collins'], categoryIds: ['young-adult', 'fantasy-sci-fi'], priceCents: 22900, stock: 31, popularity: 86, featured: false, trending: false, addedOn: '2026-02-25', series: { name: 'The Hunger Games', number: 1 },
    description: 'Katniss Everdeen volunteers to take her sister’s place in a televised fight to the death.' },
  { id: 'the-fault-in-our-stars', title: 'The Fault in Our Stars', authors: ['John Green'], categoryIds: ['young-adult', 'fiction'], priceCents: 22500, stock: 15, popularity: 73, featured: false, trending: false, addedOn: '2026-01-30',
    description: 'Hazel Grace Lancaster meets Augustus Waters at a cancer support group, and their story changes both of them.' },
  { id: 'six-of-crows', title: 'Six of Crows', authors: ['Leigh Bardugo'], categoryIds: ['young-adult', 'fantasy-sci-fi'], priceCents: 26500, stock: 12, popularity: 83, featured: false, trending: true, addedOn: '2026-03-05', series: { name: 'Six of Crows', number: 1 },
    description: 'Criminal prodigy Kaz Brekker assembles a crew of outcasts for an impossible heist.' },
  // Non-fiction, self-development, memoir
  { id: 'atomic-habits', title: 'Atomic Habits', authors: ['James Clear'], categoryIds: ['business-self-development', 'non-fiction'], priceCents: 31500, stock: 40, popularity: 87, featured: false, trending: false, addedOn: '2026-01-15',
    description: 'A practical guide to building good habits and breaking bad ones through small, consistent changes.' },
  { id: 'sapiens', title: 'Sapiens: A Brief History of Humankind', authors: ['Yuval Noah Harari'], categoryIds: ['non-fiction', 'history-politics'], priceCents: 33500, stock: 18, popularity: 81, featured: false, trending: false, addedOn: '2026-02-18',
    description: 'A sweeping history of our species, from the Stone Age to the present.' },
  { id: 'thinking-fast-and-slow', title: 'Thinking, Fast and Slow', authors: ['Daniel Kahneman'], categoryIds: ['non-fiction', 'business-self-development'], priceCents: 31900, stock: 10, popularity: 68, featured: false, trending: false, addedOn: '2025-11-28',
    description: 'A Nobel laureate explains the two systems that drive the way we think and make decisions.' },
  { id: 'long-walk-to-freedom', title: 'Long Walk to Freedom', authors: ['Nelson Mandela'], categoryIds: ['biography-memoir', 'history-politics', 'african-literature'], priceCents: 29900, stock: 16, popularity: 80, featured: false, trending: false, addedOn: '2026-04-27',
    description: 'The autobiography of Nelson Mandela, from his childhood to his presidency of South Africa.' },
  { id: 'born-a-crime', title: 'Born a Crime: Stories from a South African Childhood', authors: ['Trevor Noah'], categoryIds: ['biography-memoir', 'non-fiction', 'african-literature'], priceCents: 27900, stock: 22, popularity: 84, featured: true, trending: false, addedOn: '2026-05-29',
    description: 'Trevor Noah tells of growing up in apartheid and post-apartheid South Africa, with humour and heart.' },
  // African literature
  { id: 'things-fall-apart', title: 'Things Fall Apart', authors: ['Chinua Achebe'], categoryIds: ['african-literature', 'fiction'], priceCents: 21900, stock: 20, popularity: 69, featured: false, trending: false, addedOn: '2025-10-14',
    description: 'Okonkwo, a leader in an Igbo village, faces the arrival of colonial rule and Christian missionaries.' },
  { id: 'half-of-a-yellow-sun', title: 'Half of a Yellow Sun', authors: ['Chimamanda Ngozi Adichie'], categoryIds: ['african-literature', 'fiction'], priceCents: 27500, stock: 8, popularity: 71, featured: false, trending: false, addedOn: '2025-11-05',
    description: 'Three lives are caught up in the Nigerian civil war and the short-lived Republic of Biafra.' },
  { id: 'cry-the-beloved-country', title: 'Cry, the Beloved Country', authors: ['Alan Paton'], categoryIds: ['african-literature', 'fiction'], priceCents: 20900, stock: 14, popularity: 66, featured: false, trending: false, addedOn: '2025-09-22',
    description: 'A South African pastor travels to Johannesburg in search of his son.' },
  // Academic and educational
  { id: 'introduction-to-algorithms', title: 'Introduction to Algorithms', authors: ['Thomas H. Cormen', 'Charles E. Leiserson', 'Ronald L. Rivest', 'Clifford Stein'], categoryIds: ['academic-educational'], priceCents: 139900, stock: 6, popularity: 55, featured: false, trending: false, addedOn: '2025-08-19',
    description: 'A comprehensive university textbook covering a broad range of algorithms in depth.' },
  { id: 'clean-code', title: 'Clean Code', authors: ['Robert C. Martin'], categoryIds: ['academic-educational'], priceCents: 85900, stock: 9, popularity: 58, featured: false, trending: false, addedOn: '2025-09-03',
    description: 'A handbook of agile software craftsmanship, on writing code that is readable and maintainable.' },
  // Children's
  { id: 'harry-potter-and-the-philosophers-stone', title: 'Harry Potter and the Philosopher’s Stone', authors: ['J.K. Rowling'], categoryIds: ['children', 'fantasy-sci-fi'], priceCents: 24900, stock: 35, popularity: 90, featured: false, trending: false, addedOn: '2026-06-05', series: { name: 'Harry Potter', number: 1 },
    description: 'On his eleventh birthday, Harry learns that he is a wizard and is invited to Hogwarts School.' },
  { id: 'matilda', title: 'Matilda', authors: ['Roald Dahl'], categoryIds: ['children'], priceCents: 14900, stock: 29, popularity: 72, featured: false, trending: false, addedOn: '2026-06-18',
    description: 'A gifted girl with a love of books takes on her neglectful family and a tyrannical headmistress.' },
  { id: 'the-gruffalo', title: 'The Gruffalo', authors: ['Julia Donaldson'], categoryIds: ['children'], priceCents: 12900, stock: 33, popularity: 67, featured: false, trending: false, addedOn: '2026-07-01',
    description: 'A clever mouse invents a monster to scare off the predators of the deep, dark wood. Illustrated by Axel Scheffler.' },
  { id: 'the-very-hungry-caterpillar', title: 'The Very Hungry Caterpillar', authors: ['Eric Carle'], categoryIds: ['children'], priceCents: 11900, stock: 5, popularity: 65, featured: false, trending: false, addedOn: '2026-07-09',
    description: 'A tiny caterpillar eats his way through a week of food and becomes a butterfly.' },
]

export const books: Book[] = entries.map((entry) => ({ ...entry, coverUrl: `/covers/${entry.id}.jpg` }))
