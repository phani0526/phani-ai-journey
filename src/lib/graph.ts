/**
 * Build-time knowledge graph (ARCHITECTURE.md section 5).
 *
 * Edges are written once, on the entity where the author knows them, either
 * as dedicated fields (a paper's `authors`, an event's `people`) or as typed
 * `relations`. This module turns all of them into one edge list, checks that
 * every target exists, and answers "what links here?" for any entity.
 */
import { EDGE_TYPES, type EdgeType } from '../data/vocab';
import { allEntities, refOf, type AnyEntity } from './entities';

export interface Edge {
  from: string;
  to: string;
  type: EdgeType;
  note?: string;
}

/** Astro reference() values look like { collection, id }. */
type Ref = { collection: string; id: string };
const TYPE_OF: Record<string, string> = {
  concepts: 'concept', events: 'event', people: 'person', papers: 'paper',
  organizations: 'organization', quotes: 'quote', topics: 'topic', tools: 'tool',
};
const r = (x: Ref) => `${TYPE_OF[x.collection]}/${x.id}`;

/** Translate dedicated fields into typed edges. */
function fieldEdges(e: AnyEntity): Edge[] {
  const from = refOf(e);
  const out: Edge[] = [];
  const add = (to: string, type: EdgeType, note?: string) => out.push({ from, to, type, note });
  const d = e.data as Record<string, any>;

  switch (e.collection) {
    case 'concepts':
      if (d.introducedIn) add(r(d.introducedIn), 'introduced_in');
      d.dependsOn?.forEach((x: Ref) => add(r(x), 'depends_on'));
      break;
    case 'events':
      d.people?.forEach((p: { ref: Ref; role?: string }) => out.push({ from: r(p.ref), to: from, type: 'participated_in', note: p.role }));
      d.organizations?.forEach((o: { ref: Ref; role?: string }) => out.push({ from: r(o.ref), to: from, type: 'participated_in', note: o.role }));
      d.papers?.forEach((x: Ref) => add(r(x), 'related_to'));
      d.keyIdeas?.forEach((x: Ref) => out.push({ from: r(x), to: from, type: 'introduced_in' }));
      break;
    case 'people':
      d.affiliations?.forEach((a: { ref: Ref; role?: string }) => add(r(a.ref), 'affiliated_with', a.role));
      break;
    case 'papers':
      d.authors?.forEach((x: Ref) => out.push({ from: r(x), to: from, type: 'authored' }));
      d.organizations?.forEach((x: Ref) => add(r(x), 'published_by'));
      d.introduces?.forEach((x: Ref) => out.push({ from: r(x), to: from, type: 'introduced_in' }));
      d.followUps?.forEach((x: Ref) => out.push({ from: r(x), to: from, type: 'improves_on' }));
      break;
    case 'tools':
      d.developer?.forEach((x: Ref) => add(r(x), 'developed_by'));
      if (d.steward) add(r(d.steward), 'developed_by', 'steward');
      d.implements?.forEach((x: Ref) => add(r(x), 'implements'));
      d.builtOn?.forEach((x: Ref) => add(r(x), 'built_on'));
      break;
    case 'topics':
      if (d.parent) add(r(d.parent), 'subarea_of');
      break;
    case 'quotes':
      add(r(d.speaker), 'said_by');
      d.about?.forEach((to: string) => add(to, 'quote_about'));
      break;
  }
  return out;
}

let cache: Promise<{ edges: Edge[]; entities: Map<string, AnyEntity> }> | undefined;

export function buildGraph() {
  cache ??= (async () => {
    const entities = await allEntities();
    const edges: Edge[] = [];
    const problems: string[] = [];

    for (const entity of entities.values()) {
      edges.push(...fieldEdges(entity));
      const relations = ((entity.data as any).relations ?? []) as { type: EdgeType; target: string; note?: string; sources: unknown[] }[];
      for (const rel of relations) {
        edges.push({ from: refOf(entity), to: rel.target, type: rel.type, note: rel.note });
        const status = (entity.data as any).editorial?.status;
        if ((EDGE_TYPES[rel.type] as { needsSource?: boolean }).needsSource && rel.sources.length === 0 && status === 'published') {
          problems.push(`${refOf(entity)}: "${rel.type}" edge to ${rel.target} needs a source before publication`);
        }
      }
    }

    // reference() fields are checked by Astro; free-form relation targets are checked here.
    for (const e of edges) {
      if (!entities.has(e.to)) problems.push(`${e.from}: edge "${e.type}" points to missing entity ${e.to}`);
      if (!entities.has(e.from)) problems.push(`edge "${e.type}" comes from missing entity ${e.from}`);
    }
    if (problems.length) {
      throw new Error(`Knowledge graph has ${problems.length} problem(s):\n  - ${problems.join('\n  - ')}`);
    }
    return { edges, entities };
  })();
  return cache;
}

export interface Connection {
  ref: string;
  entity: AnyEntity;
  label: string;
  note?: string;
}

/** All connections of an entity, outgoing and incoming, labelled for display. */
export async function connectionsOf(ref: string): Promise<Connection[]> {
  const { edges, entities } = await buildGraph();
  const seen = new Set<string>();
  const out: Connection[] = [];
  for (const e of edges) {
    let other: string | undefined;
    let label: string | undefined;
    const def = EDGE_TYPES[e.type] as { label: string; inverse: string };
    if (e.from === ref) { other = e.to; label = def.label; }
    else if (e.to === ref) { other = e.from; label = def.inverse; }
    if (!other || !label) continue;
    const key = `${label}|${other}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ ref: other, entity: entities.get(other)!, label, note: e.note });
  }
  return out;
}

/**
 * Orders concepts so prerequisites come first (depends_on edges), keeping the
 * input order among concepts with no dependency between them.
 */
export function prerequisiteOrder<T extends { id: string; data: { dependsOn?: { id: string }[] } }>(items: T[]): T[] {
  const byId = new Map(items.map((i) => [i.id, i]));
  const out: T[] = [];
  const state = new Map<string, 'visiting' | 'done'>();
  const visit = (i: T) => {
    if (state.get(i.id) === 'done' || state.get(i.id) === 'visiting') return;
    state.set(i.id, 'visiting');
    for (const dep of i.data.dependsOn ?? []) { const d = byId.get(dep.id); if (d) visit(d); }
    state.set(i.id, 'done');
    out.push(i);
  };
  items.forEach(visit);
  return out;
}
