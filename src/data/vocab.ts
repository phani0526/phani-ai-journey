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

/**
 * Area families group the 21 areas for colour and layout on the area map.
 * Colour is a secondary cue only: every family is also named in text.
 */
export const AREA_FAMILIES = {
  foundations: { label: 'Foundations', areas: ['foundations', 'mind-and-brain'] },
  reasoning: { label: 'Reasoning & knowledge', areas: ['classical-ai', 'probabilistic-ai'] },
  learning: { label: 'Learning', areas: ['machine-learning', 'deep-learning', 'reinforcement-learning'] },
  perception: { label: 'Language, perception & action', areas: ['nlp', 'computer-vision', 'speech-and-audio', 'robotics'] },
  generative: { label: 'Generative systems & agents', areas: ['generative-ai', 'llms', 'agentic-ai'] },
  systems: { label: 'Data & infrastructure', areas: ['data-and-evaluation', 'infrastructure'] },
  society: { label: 'Safety, security & society', areas: ['security', 'safety-and-alignment', 'ethics-and-society', 'policy'] },
  future: { label: 'The future', areas: ['agi-and-future'] },
} as const satisfies Record<string, { label: string; areas: readonly (typeof TOPICS)[number][] }>;
export type AreaFamily = keyof typeof AREA_FAMILIES;
export function familyOf(area: string): AreaFamily {
  for (const [fam, def] of Object.entries(AREA_FAMILIES)) if ((def.areas as readonly string[]).includes(area)) return fam as AreaFamily;
  return 'foundations';
}

/**
 * Display years for eras. Boundaries are conventions and are contested.
 * `row` places eras on the history ribbon: 0 = dominant approach, 1 = parallel
 * threads, 2 = funding and confidence downturns (the AI winters).
 */
export const ERA_SPANS: Record<(typeof ERAS)[number], { row: number; short: string; label: string; from: number; to?: number }> = {
  precursors: { row: 0, short: 'Precursors', label: 'Precursors', from: 1840, to: 1940 },
  foundations: { row: 0, short: 'Foundations', label: 'Foundations', from: 1940, to: 1956 },
  'early-ai': { row: 0, short: 'Early AI', label: 'Early AI', from: 1956, to: 1974 },
  'first-winter': { row: 2, short: 'Winter I', label: 'First AI winter', from: 1974, to: 1980 },
  'expert-systems': { row: 0, short: 'Expert sys.', label: 'Expert systems', from: 1980, to: 1987 },
  'second-winter': { row: 2, short: 'Winter II', label: 'Second AI winter', from: 1987, to: 1993 },
  'statistical-ml': { row: 1, short: 'Statistical ML', label: 'Statistical machine learning', from: 1990, to: 2011 },
  'deep-learning': { row: 0, short: 'Deep learning', label: 'Deep learning', from: 2012, to: 2017 },
  'transformer-era': { row: 0, short: 'Transformers', label: 'Transformers', from: 2017, to: 2022 },
  'generative-era': { row: 0, short: 'Generative', label: 'Generative AI', from: 2022 },
  'agentic-era': { row: 1, short: 'Agents', label: 'Agents', from: 2024 },
};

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
  'system',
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

export const TOOL_KINDS = [
  'framework',
  'library',
  'platform',
  'language',
  'runtime',
  'compiler',
  'service',
  'protocol-sdk',
  'dataset-hub',
] as const;

export const TOOL_LIFECYCLE = ['active', 'maintenance', 'deprecated', 'archived'] as const;

/**
 * How fast an entity's facts change (ARCHITECTURE.md 13.4). Drives the default
 * review interval when editorial.reviewBy is not set.
 */
export const VOLATILITY = {
  timeless: { months: 36 },
  stable: { months: 24 },
  evolving: { months: 12 },
  volatile: { months: 6 },
} as const;
export type Volatility = keyof typeof VOLATILITY;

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
  'tools',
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
  implements: { label: 'implements', inverse: 'implemented by' },
  built_on: { label: 'built on', inverse: 'used by' },
  subarea_of: { label: 'part of area', inverse: 'subareas' },
} as const satisfies Record<
  string,
  { label: string; inverse: string; symmetric?: boolean; needsSource?: boolean }
>;
export type EdgeType = keyof typeof EDGE_TYPES;
