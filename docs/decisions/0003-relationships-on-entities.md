# 0003. Store relationships on entities; compute inverses at build time

Date: 2026-11-28 · Status: accepted

**Decision.** Typed edges are written once, in the frontmatter of the entity whose author knows them
(dedicated fields such as a paper's `authors`, or the generic `relations` list). `src/lib/graph.ts`
builds the full graph, validates every target and computes reverse links. No graph database and no
separate relationships folder.

**Why.** A single home for each fact avoids drift, keeps the graph reviewable in pull requests, and
scales to thousands of entries. ARCHITECTURE.md section 5.
