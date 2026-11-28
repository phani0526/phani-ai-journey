import { getCollection, type CollectionEntry } from 'astro:content';
import { ENTITY_COLLECTIONS, PUBLIC_STATUSES, type EntityCollection } from '../data/vocab';
import { COLLECTION_TO_TYPE } from './url';

export type AnyEntity = CollectionEntry<EntityCollection>;

/**
 * Production builds render only published and needs-review entries.
 * The dev server (and SHOW_DRAFTS=true builds, for previews) renders everything.
 * Every entry is still schema-validated in every build, whatever its status.
 */
export const SHOW_DRAFTS = import.meta.env.DEV || import.meta.env.SHOW_DRAFTS === 'true';

export function isVisible(entry: { data: { editorial: { status: string } } }): boolean {
  return SHOW_DRAFTS || (PUBLIC_STATUSES as readonly string[]).includes(entry.data.editorial.status);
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
