# Design system (Stage 2)

Status: first version, 2026-11-28. Implemented in `src/styles/` and `src/components/`.

## Direction

**A calm research instrument, built to be read for years.** This is how the "AI from 2035" idea is
delivered: through design and voice, with no narrator persona (owner's decision, ARCHITECTURE.md
13.5). The interface should feel precise and current without dating itself. That means no
gradients-as-decoration, no glassmorphism, no "AI brain" imagery and no motion for its own sake.
The visuals that carry the identity are the ones that teach: the era ribbon, the area map, the
connection rail, and later the timeline and graph explorer.

Rules of thumb:
- Information first. Every visual element must encode something real (an era, a family, a
  relationship, a status).
- Paper and ink. Warm neutral background, near-black text, a single accent for links and actions,
  and one signal colour (amber) reserved for time: "now", timeline markers, journey numbers.
- Colour is never the only cue. Area families also have a text label, and status is always written out.
- Every page works without JavaScript. The theme toggle is the only script, and it is optional.

## Typography

| Role | Typeface | Why |
|---|---|---|
| Interface and headings | IBM Plex Sans (400, 500, 600) | Technical, neutral, highly legible at small sizes |
| Long-form reading | Source Serif 4 (variable, optical sizes) | Comfortable for long explanations; signals "reference work" |
| Labels, dates, data | IBM Plex Mono (400, 500) | Precision cue for metadata: eyebrows, years, edge labels |

All three are open-licensed (SIL OFL) and self-hosted through Fontsource, so there are no
third-party font requests and visitors are not tracked. The type scale is in `tokens.css`
(`--step--2` to `--step-5`, fluid at the top end). Prose is set at about 68 characters per line.

## Colour

Tokens live in `src/styles/tokens.css`, with light and dark values. Dark mode follows the system
setting, and the header toggle cycles between Auto, Light and Dark (stored per browser).

- Neutrals: `--bg`, `--surface`, `--surface-2`, `--ink`, `--ink-2`, `--ink-3`, `--rule`, `--rule-strong`
- Accent (links, primary actions, focus): `--accent`
- Signal (time and "now"): `--signal`
- Editorial callouts: `--warn-*` (as-of and review), `--spec-*` (speculative), `--dispute-*` (disputed)
- Area families (small markers only): `--fam-foundations`, `--fam-reasoning`, `--fam-learning`,
  `--fam-perception`, `--fam-generative`, `--fam-systems`, `--fam-society`, `--fam-future`.
  The eight families group the 21 areas (`AREA_FAMILIES` in `src/data/vocab.ts`).

## Components

| Component | Use |
|---|---|
| `BaseLayout` | Header (sticky, collapses to a no-JS menu on phones), footer, fonts, theme |
| `EntityLayout` | Every entity page: type eyebrow, family dot, status badge, key facts, lede, prose, connections rail, sources, review line |
| `EntityMeta` | Type-specific key facts (born/died, date/location, authors/venue, kind/area, developer/licence) |
| `Connections` | Grouped, labelled links from the knowledge graph; unpublished targets show as "planned" |
| `SourceList` | Numbered bibliography from `sources` |
| `EntityCard` | Directory and hub cards, with family marker and planned/status variants |
| `DirectoryLayout` | Concepts, events, people, papers, organizations and tools directories |
| `EraRibbon` | Eras on one axis with parallel rows; becomes a plain list on phones |
| `Callout` | `note`, `asof` (requires a date), `speculative`, `disputed`, for use in MDX |
| `Depth` | Fold-away intermediate and advanced layers (`<Depth level="advanced" title="The maths">`) |
| `ThemeToggle` | Auto / Light / Dark |

## Page templates

- **Home**: purpose, era ribbon, area map by family, the Turing-to-agents journey (stops link as
  pages are published), and how the guide is built.
- **Area hub** (`/topics/<area>/`): what the area is, subareas, start here, core concepts in
  prerequisite order, history, people, papers and tools, open questions, related areas.
- **History** (`/history/`): ribbon plus events grouped by era.
- **Entity pages**: shared shell now; the type-specific body templates are Stage 3.

## Accessibility

- Text and UI colours meet WCAG AA contrast in both themes.
- Skip link, landmark regions, visible focus rings, `aria-current` on navigation.
- Cards use a single real link (the title) stretched over the card, so screen readers hear one link.
- Reduced-motion preference disables transitions.
- The era ribbon is decorative on desktop (`aria-hidden`) and paired with an equivalent list.

## Name and brand

"The World of AI" remains the working name. The design does not depend on it: the wordmark is
the name set in Plex Sans next to a small connected-graph glyph, and the "1950 →" tag sets the
scope. If you want to explore alternatives before launch, choose a name that describes scope
rather than hype, and check it against existing books and products (for example, "Atlas of AI"
is already a well-known book).
