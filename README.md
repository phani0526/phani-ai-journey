# The World of AI

**AI, from its origins to the age of intelligent agents.**

A connected, carefully sourced public guide to artificial intelligence: its history, the people
behind it, the research that shaped it, and how the technology works. Everything links to
everything else: an event to its people and papers, a concept to its origins, prerequisites and
what it enabled.

Part of **Phani AI Journey: Learning with AI**.

> Status: foundation stage. The architecture is approved and the platform skeleton is in place;
> the first pages are being researched and verified. Earlier material from this repository
> (the LLM architecture poster and notes) is preserved on the [`old`](../../tree/old) branch.

## Documents

- [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md): the project vision.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): taxonomy, entity types, relationship schema,
  editorial governance and technical architecture.
- [`docs/DESIGN.md`](docs/DESIGN.md): the design system (type, colour, components, accessibility).
- [`docs/decisions/`](docs/decisions/): short records of significant decisions.

## How it works

- **Astro**, built to static HTML and deployed to GitHub Pages by GitHub Actions.
- **One file per entity** in `src/content/<type>/` (concepts, events, people, papers,
  organizations, tools, quotes, topics). Prose in Markdown, structured fields in frontmatter.
- **Schemas** in `src/content.config.ts` validate every record on every build. Broken
  cross-references, missing required fields and unsourced published pages fail the build.
- **Relationships** are written once on the entity, and `src/lib/graph.ts` computes the reverse
  links shown on every page.
- **Editorial status** controls visibility: production shows only `published` and
  `needs-review` entries.
- **Shared bibliography** in `src/data/sources/`.
- **Durability checks**: `npm run lint:time` rejects undated phrases such as "currently" or
  "state of the art" so pages stay accurate for years.
- **Controlled vocabularies** (topics, eras, timeline lanes, edge types) in `src/data/vocab.ts`.

## Working locally

Requires Node 22.12 or newer.

```bash
npm install
npm run dev          # http://localhost:4321/phani-ai-journey/ (drafts visible)
npm run validate     # production build + base-path link check
SHOW_DRAFTS=true npm run build   # preview build including drafts
```

All internal links must go through `url()` or `entityUrl()` in `src/lib/url.ts` so the site works
under the GitHub Pages base path (`/phani-ai-journey/`) and under a custom domain later.

## Corrections

Accuracy matters more than volume. If you find an error, please
[open an issue](../../issues) with a source.

## License

[MIT](LICENSE).
