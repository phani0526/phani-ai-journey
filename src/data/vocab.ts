/**
 * Controlled vocabularies. These are the single source of truth for the
 * taxonomy described in docs/ARCHITECTURE.md (sections 4 and 5).
 * Adding a value here is a deliberate editorial decision: record it in
 * docs/decisions/ when it changes the taxonomy.
 */

export const TOPICS = [
  'foundations',
  'mind-and-brain',
  'classical-ai',
  'probabilistic-ai',
  'machine-learning',
  'deep-learning',
  'reinforcement-learning',
  'nlp',
  'computer-vision',
  'speech-and-audio',
  'robotics',
  'generative-ai',
  'llms',
  'data-and-evaluation',
  'infrastructure',
  'agentic-ai',
  'security',
  'safety-and-alignment',
  'ethics-and-society',
  'policy',
  'agi-and-future',
] as const;

export const ERAS = [
  'precursors',
  'foundations',
  'early-ai',
  'first-winter',
  'expert-systems',
  'second-winter',
  'statistical-ml',
  'deep-learning',
  'transformer-era',
  'generative-era',
  'agentic-era',
] as const;

export const LANES = [
  'symbolic-ai',
  'neural-networks',
  'statistical-ml',
  'reinforcement-learning',
  'nlp',
  'vision',
  'hardware',
  'organizations',
  'policy',
] as const;

export const EDITORIAL_STATUSES = [
  'planned',
  'researching',
  'draft',
  'verified',
  'published',
  'needs-review',
] as const;

/** Statuses rendered in a production build. */
export const PUBLIC_STATUSES = ['published', 'needs-review'] as const;

export const CONFIDENCE = ['high', 'medium', 'low'] as const;

export const CONCEPT_KINDS = [
  'idea',
  'technique',
  'algorithm',
  'architecture',
  'model-family',
  'hardware',
  'benchmark',
  'dataset',
  'protocol',
  'problem',
  'field',
] as const;

export const EVENT_CATEGORIES = [
  'research',
  'publication',
  'meeting',
  'competition',
  'funding',
  'institutional',
  'product',
  'policy',
  'cultural',
] as const;

export const ORGANIZATION_KINDS = [
  'university',
  'lab',
  'company',
  'government',
  'nonprofit',
  'community',
  'funder',
] as const;

export const SOURCE_TYPES = [
  'book',
  'article',
  'paper',
  'archive',
  'website',
  'interview',
  'video',
  'dataset',
] as const;

export const SOURCE_RELIABILITY = [
  'primary',
  'authoritative-secondary',
  'secondary',
  'tertiary',
] as const;

export const DATE_PRECISION = ['day', 'month', 'year', 'decade', 'circa'] as const;

/** Entity collections that can be the target of a typed edge. */
export const ENTITY_COLLECTIONS = [
  'concepts',
  'events',
  'people',
  'papers',
  'organizations',
  'quotes',
  'topics',
] as const;
export type EntityCollection = (typeof ENTITY_COLLECTIONS)[number];

/**
 * Edge vocabulary (ARCHITECTURE.md section 5.2). `inverse` is the label shown
 * on the target page; `symmetric` edges show the same label both ways;
 * `needsSource` edges are claims and must cite evidence before publication.
 */
export const EDGE_TYPES = {
  authored: { label: 'authored', inverse: 'authored by' },
  participated_in: { label: 'participated in', inverse: 'participants' },
  affiliated_with: { label: 'affiliated with', inverse: 'members' },
  collaborated_with: { label: 'collaborated with', inverse: 'collaborated with', symmetric: true },
  introduced_in: { label: 'introduced in', inverse: 'introduced' },
  developed_by: { label: 'developed by', inverse: 'developed' },
  published_by: { label: 'published by', inverse: 'published' },
  depends_on: { label: 'builds on', inverse: 'prerequisite for' },
  part_of: { label: 'part of', inverse: 'has part' },
  instance_of: { label: 'instance of', inverse: 'instances' },
  improves_on: { label: 'improves on', inverse: 'improved by' },
  superseded: { label: 'superseded', inverse: 'superseded by' },
  influenced: { label: 'influenced', inverse: 'influenced by', needsSource: true },
  inspired: { label: 'inspired', inverse: 'inspired by', needsSource: true },
  enables: { label: 'enables', inverse: 'enabled by' },
  responds_to: { label: 'responds to', inverse: 'prompted' },
  led_to: { label: 'led to', inverse: 'followed from' },
  contrasts_with: { label: 'contrasts with', inverse: 'contrasts with', symmetric: true },
  related_to: { label: 'related to', inverse: 'related to', symmetric: true },
  said_by: { label: 'said by', inverse: 'quotations' },
  quote_about: { label: 'about', inverse: 'quotations about this' },
} as const satisfies Record<
  string,
  { label: string; inverse: string; symmetric?: boolean; needsSource?: boolean }
>;
export type EdgeType = keyof typeof EDGE_TYPES;
