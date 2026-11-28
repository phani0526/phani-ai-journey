/**
 * The only way to build an internal URL. GitHub Pages serves this project
 * under /<repo>/, and a custom domain would serve it under /. Every link goes
 * through url() so content and components never hard-code either.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/'): string {
  if (/^[a-z]+:\/\//i.test(path) || path.startsWith('#')) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${clean}`;
}

/** Route segment for each entity type (stable, type-based URLs; ARCHITECTURE.md 8.1). */
export const ROUTES = {
  concept: 'concepts',
  event: 'events',
  person: 'people',
  paper: 'papers',
  organization: 'organizations',
  quote: 'quotes',
  topic: 'topics',
  tool: 'tools',
} as const;
export type EntityType = keyof typeof ROUTES;

export const COLLECTION_TO_TYPE = Object.fromEntries(
  Object.entries(ROUTES).map(([type, collection]) => [collection, type]),
) as Record<(typeof ROUTES)[EntityType], EntityType>;

/** URL of an entity from its typed reference ("person/alan-turing"). */
export function entityUrl(ref: string): string {
  const [type, id] = ref.split('/') as [EntityType, string];
  return url(`/${ROUTES[type]}/${id}/`);
}
