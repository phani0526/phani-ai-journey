import { getCollection, type CollectionEntry } from 'astro:content';
import { ENTITY_COLLECTIONS, PUBLIC_STATUSES, VOLATILITY, type EntityCollection, type Volatility } from '../data/vocab';
import { COLLECTION_TO_TYPE } from './url';

export type AnyEntity = CollectionEntry<EntityCollection>;

/**
 * Production builds render only published and needs-review entries.
 * The dev server (and SHOW_DRAFTS=true builds, for previews) renders everything.
 * Every entry is still schema-validated in every build, whatever its status.
 */
export const SHOW_DRAFTS = import.meta.env.DEV || import.meta.env.SHOW_DRAFTS === 'true';

export function isVisible(entry: { collection?: string; data: { editorial: { status: string } } }): boolean {
  // Area hubs are structural pages: they exist from day one, even before their content is written.
  if (entry.collection === 'topics') return true;
  return SHOW_DRAFTS || (PUBLIC_STATUSES as readonly string[]).includes(entry.data.editorial.status);
}

/**
 * When an entry is next due for review: editorial.reviewBy if set, otherwise
 * lastReviewed plus the interval for its volatility class (ARCHITECTURE.md 13.4).
 */
export function reviewDue(editorial: { reviewBy?: Date | null; lastReviewed?: Date | null; volatility: Volatility }): Date | null {
  if (editorial.reviewBy) return editorial.reviewBy;
  if (!editorial.lastReviewed) return null;
  const due = new Date(editorial.lastReviewed);
  due.setMonth(due.getMonth() + VOLATILITY[editorial.volatility].months);
  return due;
}

export async function visible<C extends EntityCollection>(collection: C): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(collection);
  return entries.filter(isVisible) as CollectionEntry<C>[];
}

/** Every entity in every collection, keyed by typed reference ("person/alan-turing"). */
export async function allEntities(): Promise<Map<string, AnyEntity>> {
  const map = new Map<string, AnyEntity>();
  for (const collection of ENTITY_COLLECTIONS) {
    for (const entry of await getCollection(collection)) {
      map.set(`${COLLECTION_TO_TYPE[collection]}/${entry.id}`, entry as AnyEntity);
    }
  }
  return map;
}

export function refOf(entry: AnyEntity): string {
  return `${COLLECTION_TO_TYPE[entry.collection]}/${entry.id}`;
}
