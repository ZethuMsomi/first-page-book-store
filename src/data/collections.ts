import type { Collection } from '../types/book'

export const collections: Collection[] = [
  { id: 'african', title: 'African Literature', description: 'Stories rooted across the continent.', categoryId: 'african-literature' },
  { id: 'fiction', title: 'Fiction Favourites', description: 'Novels to lose an evening to.', categoryId: 'fiction' },
  { id: 'curious', title: 'Books for Curious Minds', description: 'Essays and ideas about the real world.', categoryId: 'non-fiction' },
  { id: 'little', title: 'Little Readers', description: 'Read-aloud favourites for small people.', categoryId: 'children' },
]
