/** UI strings. All interface text lives here so other languages can be added later. */
export const en = {
  siteName: 'The World of AI',
  tagline: 'AI, from its origins to the age of intelligent agents.',
  description:
    'A connected, sourced field guide to artificial intelligence: its history, people, research papers, concepts and tools, from 1950 onward.',
  footerNote:
    'Every claim is sourced and every page is dated. Time-sensitive statements are marked with the date they were true.',
  nav: { areas: 'Areas', history: 'History', concepts: 'Concepts', people: 'People', papers: 'Papers', tools: 'Tools', paths: 'Paths' },
  types: {
    concept: 'Concept', event: 'Event', person: 'Person', paper: 'Paper',
    organization: 'Organization', quote: 'Quote', topic: 'Area', tool: 'Tool',
  },
  directories: {
    concepts: { title: 'Concepts', intro: 'Ideas, techniques, algorithms and architectures, each linked to where it came from and what it enabled.' },
    events: { title: 'Events', intro: 'Moments that shaped the field, from workshops and papers to competitions and policy.' },
    people: { title: 'People', intro: 'The researchers, engineers and thinkers behind AI, past and present.' },
    papers: { title: 'Papers', intro: 'Research papers, each linked to the concepts it introduced and the work that followed.' },
    organizations: { title: 'Organizations', intro: 'Universities, laboratories, companies and communities, described by their contributions.' },
    tools: { title: 'Tools', intro: 'Frameworks, libraries and platforms, described by the ideas they implement and their place in history.' },
  },
  connections: 'Connections',
  sources: 'Sources',
  notPublic: 'Not yet published',
  underReview: 'This page is under review. Some details may be out of date.',
  empty: 'Nothing published here yet. Entries appear once they have been researched and checked against their sources.',
} as const;
export const t = en;
