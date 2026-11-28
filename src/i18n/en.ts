/** UI strings. All interface text lives here so other languages can be added later. */
export const en = {
  siteName: 'The World of AI',
  tagline: 'AI, from its origins to the age of intelligent agents.',
  nav: { learn: 'Learn', history: 'History', people: 'People', papers: 'Papers', library: 'Library' },
  types: {
    concept: 'Concept', event: 'Event', person: 'Person', paper: 'Paper',
    organization: 'Organization', quote: 'Quote', topic: 'Topic',
  },
  connections: 'Connections',
  sources: 'Sources',
  notPublic: 'Not yet published',
  underReview: 'This page is under review. Some details may be out of date.',
  empty: 'Nothing published here yet.',
} as const;
export const t = en;
