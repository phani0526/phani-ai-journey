/**
 * Emits the knowledge graph of public entities as static JSON (for the future
 * graph explorer). Building it also validates every edge in the whole content
 * set, drafts included, so this route keeps the graph honest on every build.
 */
import type { APIRoute } from 'astro';
import { buildGraph } from '../lib/graph';
import { isVisible } from '../lib/entities';

export const GET: APIRoute = async () => {
  const { edges, entities } = await buildGraph();
  const nodes = [...entities]
    .filter(([, e]) => isVisible(e))
    .map(([ref, e]) => ({ id: ref, title: e.data.title, status: e.data.editorial.status }));
  const ids = new Set(nodes.map((n) => n.id));
  return new Response(
    JSON.stringify({ nodes, edges: edges.filter((e) => ids.has(e.from) && ids.has(e.to)) }),
    { headers: { 'Content-Type': 'application/json' } },
  );
};
