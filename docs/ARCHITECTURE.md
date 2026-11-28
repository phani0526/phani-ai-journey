# The World of AI — Stage 1 Architecture

Status: **Approved 2026-11-28** · Scope: Stage 1 (architecture). Implemented as the repository skeleton on `main`.

This document turns `PROJECT_CONTEXT.md` into a buildable architecture: what the platform's units of knowledge are, how they connect, how they are organised and navigated, how accuracy is governed, and what technology carries it. Where the vision has weak points, they are called out in section 2 with a recommended change.

---

## 1. Summary of recommendations

1. **Organise by entity type, not by subject folder.** One canonical file per thing (a person, an event, a concept, a paper). Subject areas ("Deep Learning", "LLMs") become *topic hubs* that list and order entities through metadata, not folders that contain them. This is the single most important decision: it prevents the Transformer from living in three folders at once.
2. **Relationships live in each entity's frontmatter**, as typed references to other entity IDs. Inverse links ("papers that cite this", "people involved in this event") are computed at build time. No separate graph database and no hand-maintained relationship files.
3. **A shared `sources` bibliography.** Claims cite source IDs with a page or section locator, so a book like Nilsson's *The Quest for Artificial Intelligence* is described once and cited everywhere.
4. **Editorial status, review dates and confidence are schema fields**, validated at build time. Production builds publish only `published` and `needs-review` records.
5. **Framework: Astro**, static output, deployed to GitHub Pages through GitHub Actions. Content collections with typed schemas give us build-time validation of every frontmatter field and every cross-reference, which is the governance backbone. Eleventy is a credible runner-up; Jekyll and plain HTML are not recommended.
6. **Stable, type-based URLs** (`/people/alan-turing/`, `/concepts/transformer/`) that do not change when the taxonomy is reorganised.

---

## 2. Challenges to the vision

These are places where I think the current vision would cause problems later. Each has a recommendation; none blocks Stage 1 if you disagree.

### 2.1 The taxonomy mixes two different axes
Section 3 lists *subject domains* (Machine Learning, LLMs, Safety) alongside *entity types* (People, and in section 5, Papers and Organizations). The proposed `content/` tree repeats the mix (`content/llms/` next to `content/people/`). Concepts genuinely belong to several domains: the Transformer is Deep Learning, Generative AI and LLMs; attention appears in both DL and LLMs; "optimization" appears in Foundations and ML; "planning" appears in Classical AI, Agentic AI and AGI. A folder-per-domain layout forces either duplication or arbitrary placement.

**Recommendation:** entity types are folders; domains are a controlled tag vocabulary with one `primaryTopic` per concept (for breadcrumbs and URL-independent "home") and any number of secondary topics.

### 2.2 `content/` vs `data/` would duplicate records
The conceptual tree has `content/people` *and* `data/people`, `content/history` *and* `data/events`. Two homes per entity drift apart. **Recommendation:** one file per entity. Markdown body for prose, frontmatter for structured fields. Pure data files (JSON/YAML) only for entities with no prose (e.g. a source/bibliography entry, a controlled vocabulary).

### 2.3 Too many entity types for v1
Section 8 lists 14 types. Several are better as a `kind` on a broader type, at least until volume justifies splitting: Architecture, Algorithm, Technology, Hardware and Benchmark can all be `concept` with `kind: architecture | algorithm | technique | hardware | benchmark | ...`. Regulation can be an `event` (`category: policy`) until there are enough to warrant a type. Product can wait. This keeps templates few while keeping the data splittable later (a `kind` field converts cleanly into a new collection).

### 2.4 Important subjects are missing from the taxonomy
- **Natural language processing, computer vision and speech** as domains. The history of AI is largely the history of these application fields, and LLMs make little sense without pre-Transformer NLP (n-grams, word2vec, seq2seq).
- **Probabilistic AI** (Bayesian networks, graphical models, HMMs). The bridge between symbolic AI and modern ML; Judea Pearl's work has no obvious home in the current list.
- **Evolutionary and other non-gradient methods** (genetic algorithms, swarm methods).
- **Data**: datasets, benchmarks, labelling, data curation, scaling laws. ImageNet is listed as history, but "data" as a concept area is absent.
- **Interpretability**, including mechanistic interpretability. Central to safety research and currently missing.
- **AI ethics and society** as distinct from safety and security: bias and fairness, privacy, copyright, labour and economic impact, misinformation. Conflating these with "safety" misrepresents both fields.
- **Policy and regulation** appears as a timeline view (section 4) but has no domain in section 3.
- **Cognitive science and neuroscience origins** (McCulloch–Pitts, Hebb, cybernetics). Without them the "Origins" story starts too late.
- **Robotics** is only under AGI; it deserves its own domain with its own history (Shakey, etc.).

The proposed domain list in section 4 includes these.

### 2.5 "Connection to Agentic AI" on every concept page
Forcing this section onto, say, "Support Vector Machines" or "Entropy" will produce filler. **Recommendation:** make it an optional section that appears when a real relationship exists (the template renders it automatically when the concept has `enables`/`related_to` edges into the Agentic AI topic).

### 2.6 Beginner / intermediate / advanced as separate pages
Writing three versions of each page triples maintenance. **Recommendation:** one page per concept with layered depth: the intuitive explanation is always visible; technical and mathematical layers are expandable sections. Each layer is a named section in the Markdown so it can be validated and later filtered.

### 2.7 Quotations are high-risk content
Many widely circulated AI quotes are misattributed or garbled (Quote Investigator has documented several). **Recommendation:** a quote cannot reach `published` without a primary source citation with a page or timestamp locator; paraphrases are a separate `type: paraphrase` and display differently; "attributed but unverified" quotes are either excluded or published explicitly as disputed with the evidence. Start with a small set (10 to 20) of quotes verified against original documents.

### 2.8 Current developments will rot
**Recommendation:** model them as a separate `dispatch` type with a mandatory `asOf` date and a `reviewBy` date. Each dispatch must link to at least one permanent concept page (enforced by schema). After `reviewBy`, the build flags it, and the dispatch is either folded into the permanent page, archived, or updated. Cap the section's homepage presence to a small strip.

### 2.9 Dates in history are rarely clean
"The Dartmouth Conference, 1956" ran over roughly eight weeks with participants coming and going; the proposal was dated 1955. Many events have only a year, or disputed dates. **Recommendation:** a date model with `start`, optional `end`, and `precision` (`day | month | year | decade | circa`), plus a `dateNote` for disputes. The timeline renders ranges and approximate dates honestly.

### 2.10 Naming and multi-language
The name is undecided, which is fine for Stage 1, but it determines the repository name and therefore the GitHub Pages base path. The architecture below is base-path agnostic so the name can be chosen in Stage 2. For future languages: keep the default language unprefixed in URLs now (Astro i18n supports this) and keep all UI strings in a dictionary from day one, so adding `/es/` later breaks nothing.

---

## 3. Existing platforms: what to learn from them

A brief review of the closest comparables. None of them combines history, people, papers and technical concepts into one connected, curated, beginner-to-advanced resource, which is the gap this project fills.

| Platform | What it does well | What it lacks / lesson |
|---|---|---|
| **Wikipedia / Wikidata** | Breadth; Wikidata is a true knowledge graph with typed statements and references per statement | Uneven depth and quality; no learning paths; the per-statement referencing model is worth copying in spirit |
| **Stanford Encyclopedia of Philosophy** | Expert-authored, versioned, dated revisions, rigorous bibliography | Text-heavy; but its "revision history + author + date" governance is the model for credibility |
| **Distill.pub** (dormant since 2021) | Gold standard for interactive, visual explanation of ML | Small output; shows that interactive explainers are expensive, so reserve them for high-value concepts |
| **Jay Alammar's *Illustrated Transformer*, Lilian Weng's blog, 3Blue1Brown** | Clear visual intuition; very widely used | Individual articles, not a connected system; no history or people layer |
| **Dive into Deep Learning (d2l.ai)** | Progressive, executable, textbook-grade | Linear book structure; no graph, no history |
| **Papers with Code** | Papers linked to tasks, datasets, code and benchmarks | Shut down by Meta in 2025, with traffic redirected to Hugging Face. Lesson: do not depend on a third-party site for core links; store our own canonical metadata (arXiv ID, DOI) |
| **Our World in Data (AI), Epoch AI, Stanford AI Index** | Data-driven trends: compute, cost, model counts | Quantitative, not conceptual; excellent primary sources to cite in infrastructure and economics pages |
| **Computer History Museum timelines** | Authoritative early-computing history with artefacts | Not AI-specific beyond early decades; strong source for history entries |

Takeaways folded into this architecture: per-claim sources (Wikidata), dated revisions and named review (SEP), interactives only where they teach (Distill), owned canonical metadata (Papers with Code's closure), and layered depth (d2l, Alammar).

---

## 4. Taxonomy

Two independent axes.

### 4.1 Axis A: entity types (what a thing *is*)

| Type | Collection | Has prose body | v1? | Notes |
|---|---|---|---|---|
| Concept | `concepts` | Yes | Yes | `kind`: `idea`, `technique`, `algorithm`, `architecture`, `model-family`, `hardware`, `benchmark`, `dataset`, `protocol`, `problem` |
| Event | `events` | Yes | Yes | `category`: `research`, `publication`, `meeting`, `competition`, `funding`, `institutional`, `product`, `policy`, `cultural` |
| Person | `people` | Yes | Yes | |
| Paper | `papers` | Yes | Yes | Also usable as a citation source |
| Organization | `organizations` | Yes | Yes | `kind`: `university`, `lab`, `company`, `government`, `nonprofit`, `community` |
| Tool | `tools` | Yes | Yes | Software, frameworks and platforms such as PyTorch (added in section 13.2) |
| Model | `models` | Short | Stage 4+ | Specific trained systems (AlexNet, GPT-2, AlphaGo). Until then, use `concept` with `kind: model-family` |
| Quote | `quotes` | Short | Yes (small) | Strict verification rules (2.7) |
| Source | `sources` | No (data) | Yes | Books, articles, archives, websites, interviews |
| Topic | `topics` | Yes | Yes | Domain hubs (axis B made concrete) |
| Learning path | `paths` | Yes | Stage 4 | Ordered sequence of entity IDs with commentary |
| Dispatch | `dispatches` | Yes | Stage 4+ | Dated current-developments note (2.8) |
| Glossary term | (part of `concepts`) | | | Short concepts with `depth: stub` serve as glossary; avoids a second definition store |

Product, Regulation, Hardware and Benchmark are deliberately not separate types in v1 (see 2.3).

### 4.2 Axis B: topic domains (what a thing is *about*)

Controlled vocabulary. Each concept has exactly one `primaryTopic` and zero or more `topics`. Events, people, papers and organisations carry `topics` for filtering.

```
foundations          Mathematics & Foundations (linear algebra, probability, info theory, complexity)
mind-and-brain       Cognitive science, neuroscience & cybernetics origins        [new]
classical-ai         Symbolic AI, logic, search, planning, knowledge representation
probabilistic-ai     Bayesian networks, graphical models, uncertainty             [new]
machine-learning
deep-learning
reinforcement-learning   (split from ML: its own history and lineage to AlphaGo and RLHF)  [new]
nlp                  Natural language processing                                   [new]
computer-vision                                                                     [new]
speech-and-audio                                                                    [new]
robotics             (promoted from AGI)                                           [new]
generative-ai
llms
data-and-evaluation  Datasets, benchmarks, scaling laws, evaluation methodology    [new]
infrastructure       Hardware, compute, distributed systems, economics
agentic-ai
security             AI and agent security (prompt injection, sandboxing, least privilege)
safety-and-alignment Alignment, reward hacking, interpretability, evaluations
ethics-and-society   Fairness, privacy, copyright, labour, misinformation          [new]
policy               Regulation and governance                                     [new]
agi-and-future
```

Note the split of the vision's "AI security and safety" into `security` (engineering discipline, mostly concrete and current) and `safety-and-alignment` (research field with open questions). They share audiences but have different evidence standards and a different rate of change.

### 4.3 Axis C: eras (for history)

A small controlled list used by the timeline, overlapping rather than sequential:

`precursors (–1940)` · `foundations (1940–1956)` · `early-ai (1956–1974)` · `first-winter (1974–1980)` · `expert-systems (1980–1987)` · `second-winter (1987–1993)` · `statistical-ml (1990–2011)` · `deep-learning (2012–2017)` · `transformer-era (2017–2022)` · `generative-era (2022–)` · `agentic-era (2024–)`

Era boundaries are conventions and are contested (the winters especially). The era pages must say so, and events can belong to more than one era.

### 4.4 Timeline lanes

Parallel developments are shown by **lanes**, derived from topics: Symbolic AI, Neural networks, Statistical ML, Reinforcement learning, NLP, Vision, Hardware, Organizations, Policy. The default "overall" view shows all lanes; each lane view filters. This directly answers the vision's "not a single linear progression" requirement.

---

## 5. Relationship schema

### 5.1 Principles
- Edges are stored **once**, on the entity where the author is most likely to know them (a paper lists its authors; a person does not list every paper).
- Every edge type has a defined **inverse label** for display ("introduced in" ↔ "introduced"). Inverse links are computed at build time.
- Targets are entity IDs (`collection/slug`), and the build fails on dangling references.
- Edges can carry an optional `note` and `sources`, because relationships such as "influenced" are claims that need evidence.

### 5.2 Edge vocabulary (v1)

| Edge | Inverse label | Typical from → to | Notes |
|---|---|---|---|
| `authored` | authored by | person → paper | Usually stored on the paper as `authors` |
| `participated_in` | participants | person → event | Usually stored on the event as `people` (with `role`) |
| `affiliated_with` | members | person → organization | With optional `from`/`to` years |
| `collaborated_with` | collaborated with | person ↔ person | Symmetric |
| `introduced_in` | introduced | concept → paper/event | The canonical origin |
| `developed_by` | developed | concept/model → person/organization | |
| `published_by` | published | paper → organization (venue or lab) | Venue stored as a field; this is for institutions |
| `depends_on` | prerequisite for | concept → concept | Drives learning paths and "before you read this" |
| `part_of` | has part | concept → concept | e.g. Q/K/V part of attention |
| `instance_of` | instances | concept/model → concept | e.g. BERT instance of Transformer encoder |
| `improves_on` | improved by | concept/paper → concept/paper | |
| `superseded` | superseded by | concept → concept | Use carefully; "superseded" is often only partial |
| `influenced` | influenced by | any → any | Requires a source |
| `inspired` | inspired by | any → any | Weaker than influenced; requires a source |
| `enables` | enabled by | concept → concept | |
| `responds_to` | prompted | event/paper → event/paper | e.g. Lighthill Report → funding cuts |
| `led_to` | followed from | event → event | Historical sequence (not strict causation) |
| `contrasts_with` | contrasts with | concept ↔ concept | e.g. LLM vs agent; symbolic vs connectionist |
| `related_to` | related to | any ↔ any | Fallback; keep use low and review periodically |
| `said_by` | quotations | quote → person | Generated from a quote's `speaker` |
| `quote_about` | quotations about this | quote → concept/event | |

Two edges that matter for the "everything connected" principle and are easy to forget: `depends_on` (powers learning paths and prerequisite boxes) and `contrasts_with` (powers comparison pages).

### 5.3 Example graph fragment

```
concept/transformer
  introduced_in → paper/attention-is-all-you-need-2017
  depends_on    → concept/attention, concept/embeddings, concept/positional-encoding
  improves_on   → concept/seq2seq (note: replaced recurrence with attention)
  enables       → concept/large-language-model
  inverse (computed): instances ← concept/bert, concept/gpt
paper/attention-is-all-you-need-2017
  authors → 8 people · published_by → organization/google-brain, organization/google-research
```

---

## 6. Content model and example records

All examples are illustrative, but every fact in them has been checked against widely documented sources; they still need formal verification against primary sources in Stage 3 before publication.

### 6.1 Shared fields (every entity)

```yaml
id: alan-turing            # = filename slug; immutable once published
title: Alan Turing
summary: >-                # 1–2 sentences, used in cards, SEO description, search
  ...
topics: [foundations, classical-ai]
editorial:
  status: draft            # planned | researching | draft | verified | published | needs-review
  confidence: high         # high | medium | low  (how settled the facts are)
  authors: [phani]
  reviewers: []
  created: 2026-11-28
  updated: 2026-11-28
  lastReviewed: null
  reviewBy: 2027-11-28     # concepts in fast-moving areas get shorter intervals
  changelog:
    - { date: 2026-11-28, note: Initial draft }
sources:                   # citations for the page as a whole
  - { ref: hodges-1983, locator: "ch. 1" }
relations: []              # typed edges not covered by dedicated fields
```

Inline citations in Markdown use a component, e.g. `<Cite ref="hodges-1983" locator="p. 23" />`, rendering as numbered footnotes linked to the bibliography.

### 6.2 Event: Dartmouth Summer Research Project (1956)

`src/content/events/dartmouth-summer-research-project-1956.md`

```yaml
id: dartmouth-summer-research-project-1956
title: Dartmouth Summer Research Project on Artificial Intelligence
shortTitle: Dartmouth Workshop
date:
  start: 1956-06-18
  end: 1956-08-17
  precision: day
  dateNote: >-
    Commonly cited dates; participants attended for different periods and
    some sources give only "summer 1956". Verify against the Dartmouth archives.
category: meeting
eras: [foundations, early-ai]
lanes: [symbolic-ai]
location: Dartmouth College, Hanover, New Hampshire, USA
people:
  - { ref: john-mccarthy, role: organizer }
  - { ref: marvin-minsky, role: organizer }
  - { ref: nathaniel-rochester, role: organizer }
  - { ref: claude-shannon, role: organizer }
  - { ref: allen-newell, role: participant }
  - { ref: herbert-simon, role: participant }
organizations:
  - { ref: dartmouth-college, role: host }
  - { ref: rockefeller-foundation, role: funder }
papers:
  - ref: dartmouth-proposal-1955     # "A Proposal for the Dartmouth Summer Research Project on AI", dated 31 Aug 1955
keyIdeas: [concept/artificial-intelligence-term, concept/symbolic-ai]
relations:
  - { type: led_to, target: event/logic-theorist-demonstration-1956,
      note: Newell and Simon presented the Logic Theorist; verify framing }
topics: [classical-ai]
editorial: { status: draft, confidence: medium, ... }
sources:
  - { ref: dartmouth-proposal-1955 }
  - { ref: mccorduck-2004, locator: "ch. 5" }
```

Body sections (event template): Context · What happened · The problem they set out to address · Who was there · Key ideas · Why it mattered · What followed · Disputed points · Sources.

### 6.3 Person: Alan Turing

`src/content/people/alan-turing.md`

```yaml
id: alan-turing
title: Alan Turing
fullName: Alan Mathison Turing
born: { date: 1912-06-23, place: "Maida Vale, London, England" }
died: { date: 1954-06-07, place: "Wilmslow, Cheshire, England" }
nationality: British
fields: [mathematics, logic, computer-science, cryptanalysis, mathematical-biology]
affiliations:
  - { ref: kings-college-cambridge, from: 1931, role: student, later fellow }
  - { ref: princeton-university, from: 1936, to: 1938, role: PhD student }
  - { ref: government-code-and-cypher-school, from: 1939, to: 1945 }
  - { ref: national-physical-laboratory, from: 1945, to: 1947 }
  - { ref: university-of-manchester, from: 1948 }
knownFor:
  - concept/turing-machine
  - concept/turing-test
  - concept/computability
keyWorks:
  - paper/on-computable-numbers-1936
  - paper/computing-machinery-and-intelligence-1950
events: [event/computing-machinery-and-intelligence-published-1950]
quotes: [quote/turing-can-machines-think-1950]
images:
  - { file: alan-turing.jpg, credit: "...", license: "...", source: "..." }  # licensing required
topics: [foundations, classical-ai, agi-and-future]
editorial: { status: draft, confidence: high, ... }
sources:
  - { ref: hodges-1983 }
  - { ref: turing-archive-kings }
```

Body sections (person template): Overview · Early life (short) · Major contributions (each linked to a concept) · Ideas in context · Collaborators and influence · Legacy and later interpretations · Common myths (e.g. film portrayals) · Selected works · Sources.

### 6.4 Concept: Transformer

`src/content/concepts/transformer.md`

```yaml
id: transformer
title: Transformer
kind: architecture
primaryTopic: deep-learning
topics: [deep-learning, nlp, generative-ai, llms]
aliases: [Transformer architecture, Transformer model]
depth: full                   # stub | standard | full
levels: [beginner, intermediate, advanced]   # which depth layers exist in the body
introducedIn: paper/attention-is-all-you-need-2017
dependsOn: [attention, embeddings, positional-encoding, residual-connections, layer-normalization]
relations:
  - { type: improves_on, target: concept/seq2seq,
      note: Replaced recurrence with self-attention, enabling parallel training }
  - { type: enables, target: concept/large-language-model }
  - { type: contrasts_with, target: concept/recurrent-neural-network }
visuals:
  - { kind: svg, file: transformer-block.svg, alt: "..." }
  - { kind: interactive, component: AttentionExplorer, stage: 6 }
editorial: { status: draft, confidence: high, reviewBy: 2027-05-28, ... }
sources:
  - { ref: paper/attention-is-all-you-need-2017 }
```

Body sections (concept template, adapted from vision §9): What is it? · Why does it exist / what problem does it solve? · How does it work (intuitive) · Visual explanation · Practical example · Technical explanation (expandable) · Mathematics (expandable) · Historical context (auto-includes origin paper/event card) · Common misconceptions · Limitations · Modern applications · Connection to Agentic AI (only when edges exist) · Related topics (auto from graph) · Further reading.

### 6.5 Paper: Attention Is All You Need (2017)

`src/content/papers/attention-is-all-you-need-2017.md`

```yaml
id: attention-is-all-you-need-2017
title: Attention Is All You Need
authors:                       # order as published
  - ashish-vaswani
  - noam-shazeer
  - niki-parmar
  - jakob-uszkoreit
  - llion-jones
  - aidan-gomez
  - lukasz-kaiser
  - illia-polosukhin
year: 2017
firstAvailable: 2017-06-12     # arXiv v1
venue: Advances in Neural Information Processing Systems 30 (NIPS 2017)
identifiers:
  arxiv: "1706.03762"
  doi: null
links:
  original: https://arxiv.org/abs/1706.03762
  proceedings: https://papers.nips.cc/paper/7181-attention-is-all-you-need
organizations: [google-brain, google-research]
introduces: [concept/transformer, concept/multi-head-attention, concept/scaled-dot-product-attention]
problem: >-
  Recurrent sequence models were slow to train because computation was
  sequential across time steps.
contribution: >-
  An encoder–decoder architecture built entirely on attention, achieving
  state-of-the-art machine-translation results with far more parallel training.
followUps: [paper/bert-2018, paper/gpt-2018]
topics: [deep-learning, nlp, llms]
editorial: { status: draft, confidence: high, ... }
```

Body sections (paper template): In one sentence · The problem · The main idea · Key results (with numbers, cited) · Why it mattered · What followed · Limitations and critiques · Reading guide (which sections to read first).

Note that "BERT" and "GPT" are linked as follow-up papers here *and* as concepts (`instance_of: transformer`); the paper says what was published, the concept says what it is.

### 6.6 Quote

`src/content/quotes/turing-can-machines-think-1950.yaml`

```yaml
id: turing-can-machines-think-1950
text: "I propose to consider the question, 'Can machines think?'"
type: exact                    # exact | paraphrase | translation
speaker: alan-turing
date: { start: 1950-10, precision: month }
source: { ref: paper/computing-machinery-and-intelligence-1950, locator: "p. 433" }
context: Opening sentence of the paper, which then replaces the question with the imitation game.
about: [concept/turing-test, concept/machine-intelligence]
verification:
  checkedAgainst: primary      # primary | reliable-secondary
  checkedBy: phani
  checkedOn: null
editorial: { status: draft }
```

### 6.7 Source (bibliography entry)

`src/data/sources/hodges-1983.yaml`

```yaml
id: hodges-1983
type: book
title: "Alan Turing: The Enigma"
authors: ["Andrew Hodges"]
year: 1983
publisher: Burnett Books / Hutchinson
reliability: authoritative-secondary   # primary | authoritative-secondary | secondary | tertiary
url: null
```

---

## 7. Editorial governance

### 7.1 Status lifecycle

```
planned → researching → draft → verified → published
                                   ↑            ↓
                                   └── needs-review ←── (reviewBy passed, or flagged)
```

| Status | Meaning | Visible in production? |
|---|---|---|
| planned | Placeholder in the map, no content | No (but appears as "coming" in topic maps if `showPlanned`) |
| researching | Sources being gathered | No |
| draft | Written, not checked | No |
| verified | Facts and citations checked against sources by a second pass | No (staging preview only) |
| published | Live | Yes |
| needs-review | Was published; facts may be stale or challenged | Yes, with a visible "under review" notice |

### 7.2 Rules enforced by the build (schema validation)
- `published` requires: at least one source; `lastReviewed` set; for quotes, `verification.checkedAgainst: primary` (or an explicit `disputed: true` note).
- Every `ref` resolves to an existing entity; unresolved references fail the build.
- Links to planned entities render as plain text with a "planned" marker rather than as broken links.
- `reviewBy` in the past produces a build warning and a report (`/admin/review-queue/` in non-production builds).
- Dispatches require `asOf`, `reviewBy` and at least one link to a concept.

### 7.3 Writing conventions (to be expanded in `docs/EDITORIAL.md`)
- Distinguish **established**, **contested** and **speculative** claims, using callout components (`<Disputed>`, `<Speculative>`).
- Prefer primary sources; secondary sources must be authoritative (named historians, peer-reviewed surveys).
- Numbers (parameters, compute, dates) always cited.
- No unsourced superlatives ("the first", "revolutionary"). "First" claims are notoriously contested in AI history and need a source and, usually, a qualifier.

---

## 8. Information architecture and navigation

### 8.1 URL scheme (stable, type-based)

```
/                               Home
/topics/                        All domains (a visual map)
/topics/deep-learning/          Topic hub: overview, key concepts in learning order, timeline lane, people, papers
/concepts/transformer/          Concept page
/history/                       Timeline (overall, with lanes)
/history/eras/early-ai/         Era page
/history/lanes/neural-networks/ Lane timeline
/events/dartmouth-summer-research-project-1956/
/people/                        Directory (filter by topic, era, organisation)
/people/alan-turing/
/papers/                        Directory (filter by year, topic)
/papers/attention-is-all-you-need-2017/
/organizations/google-deepmind/
/quotes/
/paths/                         Learning paths
/paths/from-turing-to-agents/   The guiding journey from vision §17
/now/                           Current developments (dispatches)
/glossary/                      Generated from stub concepts
/about/  /about/sources/  /about/editorial-policy/  /changelog/
/search/                        (Stage 6; static index)
```

Why type-based rather than `/deep-learning/transformer/`: topics will be renamed and split as the field evolves; entity types will not. A concept's topic can change without breaking any inbound link.

### 8.2 Primary navigation

**Learn** (topics map + paths) · **History** (timeline) · **People** · **Papers** · **Library** (organisations, quotes, glossary, sources) · **Now** · Search

Agentic AI gets a featured slot on the homepage and in Learn, rather than a top-level menu item, so the platform's identity stays "the world of AI" rather than "an agents site".

### 8.3 Page-level navigation (every entity page)
- Breadcrumb from `primaryTopic` (concepts) or type (others).
- **"Before this"** box (from `depends_on`) and **"Where this leads"** (from `enables`, inverse `depends_on`).
- **Connections panel**: grouped computed links (people, events, papers, concepts) with relationship labels.
- **Timeline context strip**: the entity's date(s) placed on a mini-timeline with neighbours in the same lane.
- **Path context**: if the page is in a learning path, previous/next within that path.

### 8.4 Homepage (structure only; design is Stage 2)
1. One-line purpose statement.
2. Three entry points: *Start learning* (paths), *Explore history* (timeline), *Browse the map* (topics).
3. Featured path: From Turing to Agents.
4. Small "Now" strip (3 dispatches max).

---

## 9. Technology recommendation

### 9.1 Requirements that actually discriminate

| Requirement | Why it matters here |
|---|---|
| Typed, validated frontmatter | Governance (§7) and cross-references (§5) must fail the build when wrong, at thousands of entries |
| Cross-collection queries at build time | Computing inverse edges, topic hubs, timelines and paths from metadata |
| Zero-JS by default, opt-in interactivity | Fast, accessible pages, with interactive timelines and playgrounds only where needed |
| Markdown with embedded components | Authors write prose, but drop in `<Cite>`, diagrams, `<Disputed>` callouts |
| GitHub Pages static output with base-path support | Hosting constraint |
| Scales to thousands of pages with reasonable build times | Growth target |
| Low maintenance for a small team | Sustainability |

### 9.2 Comparison

| | Astro | Eleventy (11ty) | Jekyll | Plain HTML/CSS/JS |
|---|---|---|---|---|
| Schema-validated content | **Built in** (content collections, Zod schemas, `reference()` validates cross-collection links) | Possible via custom code or plugins | No | No |
| Cross-entity queries | Typed `getCollection()` API | Flexible collections API, untyped | Liquid, limited | Hand-written build scripts |
| Interactive components | **Islands**: ship JS only for interactive parts; can use any UI framework or plain web components | Bring your own bundling | Bring your own | Hand-rolled |
| MDX / components in Markdown | Yes | Via plugins / shortcodes | Includes only | No |
| GitHub Pages | Official guide and official Action | Works via Actions | Native, but GitHub's built-in Jekyll restricts plugins | Native |
| Build speed at scale | Good | Excellent | Slow at scale | n/a |
| Ecosystem fit | Pagefind search, image optimisation, sitemap, RSS, i18n routing all first-party or standard | Good plugin ecosystem | Ageing | None |
| Risk | Faster release cadence (major versions roughly yearly; Astro 7 is current and used here) means occasional upgrades | Very stable | Low momentum | Becomes a homemade framework within months |

### 9.3 Recommendation: Astro

The deciding factor is not performance or popularity; it is that **content collections with schemas turn the editorial rules and the knowledge graph into compile-time checks**. A dangling reference to `person/john-mcarthy` (typo), a published quote with no primary source, or an event missing its date precision would each fail the build. Eleventy can do all of this, but we would be writing and maintaining that validation layer ourselves. Islands architecture is the second factor: the timeline, graph explorer and playgrounds can be interactive while the rest of each page ships as static HTML.

Supporting choices (all static, no paid services):
- **Search:** Pagefind (static index generated at build time; works on GitHub Pages).
- **Interactivity:** plain web components or a small framework (Preact or Svelte) only inside islands; decided in Stage 6, not now.
- **Diagrams:** hand-authored SVG as the default; D3 only for data-driven visuals (timeline, graph).
- **Math:** KaTeX rendered at build time (no client JS).
- **Styling:** plain CSS with custom properties (design tokens) for light/dark themes; no utility framework required. Decided in Stage 2.
- **Graph explorer (Stage 6):** build emits `graph.json` from the collections; a client island renders it. No database.

### 9.4 GitHub Pages and base-path handling

GitHub Pages serves a project repository at `https://<user>.github.io/<repo>/`, so every internal URL must include `/<repo>/`. A custom domain later serves from `/`. The architecture must work in both without editing content.

1. `astro.config.mjs`:
   ```js
   export default defineConfig({
     site: 'https://phani0526.github.io',
     base: process.env.BASE_PATH ?? '/phani-ai-journey',   // '/' once a custom domain is set
     trailingSlash: 'always',
     output: 'static',
   });
   ```
2. **Never hard-code root-relative links.** All internal links go through one helper, e.g. `url('/people/alan-turing/')`, which prefixes `import.meta.env.BASE_URL`. Content authors link by entity ID (`[[person:alan-turing]]` or a `<Link to="person/alan-turing">` component), never by URL, so content stays base-path agnostic and survives URL scheme changes.
3. Static assets in `public/` are referenced through the same helper; images imported via Astro's asset pipeline get correct paths automatically.
4. A lint check in CI fails on any `href="/` or `src="/` in built HTML that lacks the base prefix.
5. Deploy with GitHub Actions (the official Astro action), not the legacy branch-based Jekyll publisher. (A `.nojekyll` file is then unnecessary.)
6. `404.html` generated by Astro is served by Pages for unknown paths. Renamed slugs get static redirect pages (Astro `redirects` config emits meta-refresh pages, which work on Pages).
7. A custom domain later requires only a `CNAME` file in `public/` and setting `BASE_PATH=/`.

### 9.5 Repository structure (Astro-adjusted)

```
/
├── PROJECT_CONTEXT.md
├── README.md
├── astro.config.mjs
├── package.json
├── docs/                       # Project docs (not published as site pages)
│   ├── ARCHITECTURE.md
│   ├── EDITORIAL.md            # Writing and sourcing rules (Stage 2/3)
│   └── decisions/              # Short ADRs, one per significant decision
├── src/
│   ├── content.config.ts       # Collection schemas: the single source of truth for the data model
│   ├── content/                # One file per entity. Markdown/MDX bodies + frontmatter
│   │   ├── concepts/
│   │   ├── events/
│   │   ├── people/
│   │   ├── papers/
│   │   ├── organizations/
│   │   ├── quotes/             # YAML
│   │   ├── topics/
│   │   ├── paths/
│   │   └── dispatches/
│   ├── data/                   # Prose-free data
│   │   ├── sources/            # Bibliography (YAML)
│   │   └── vocab/              # topics, eras, lanes, edge types (YAML)
│   ├── lib/                    # Build-time logic: graph builder (inverse edges), url(), date formatting
│   ├── layouts/                # One per entity type: ConceptLayout, EventLayout, PersonLayout, PaperLayout…
│   ├── components/             # Cite, Link, Disputed, ConnectionsPanel, TimelineStrip, DepthSection…
│   ├── islands/                # Interactive components (timeline, graph, playgrounds)
│   ├── pages/                  # Routes: [type]/[slug] pages, hubs, timeline, directories
│   ├── styles/                 # Tokens, base, themes
│   └── i18n/                   # UI strings (English only for now)
├── public/                     # Static files copied as-is (favicons, CNAME later)
├── assets/                     # Source images, SVG diagrams, GIFs (processed by Astro)
├── scripts/                    # Maintenance scripts: review-queue report, link checker, new-entity scaffolder
└── .github/workflows/          # build + validate + deploy
```

Differences from the conceptual tree in the vision: no subject folders under `content/` (see 2.1); no parallel `data/people` or `data/events` (see 2.2); `relationships/` removed because edges live on entities; `animations/` and `playgrounds/` folded into `assets/` and `islands/`.

---

## 10. Scalability: how later features attach without rewrites

| Future feature | Foundation already in place |
|---|---|
| Global search | Pagefind indexes built HTML; `summary` and `topics` fields feed result snippets and filters |
| Topic filters, tags | Controlled topic vocabulary on every entity |
| Learning paths | `paths` collection + `depends_on` edges |
| Knowledge graph explorer | Graph builder in `src/lib` emits `graph.json` |
| Timeline filters | `eras`, `lanes`, `topics`, date precision |
| Quizzes | A `quiz` field or MDX component on concept pages; answers in frontmatter |
| Bookmarks / progress | Client-side `localStorage` keyed by stable entity IDs; no backend |
| YouTube integration | `media: [{ kind: youtube, id, title, creator }]` field on any entity |
| GitHub references | `code: [{ repo, description, official: bool }]` field on papers/concepts |
| Research collections | Same shape as paths, unordered |
| Changelog | `editorial.changelog` per entity + git history; site-wide `/changelog/` generated |
| Multiple languages | Astro i18n with unprefixed default locale; UI strings already in `src/i18n` |

---

## 11. Minimum connected core (proposed scope for Stages 3–4)

To validate "build the map before filling the territory", the first content should be a small, dense, fully connected cluster along the §17 journey rather than broad coverage. Roughly:

- **People (8):** Turing, McCarthy, Minsky, Shannon, Rosenblatt, Hinton, LeCun, Vaswani.
- **Events (8):** Turing 1950 paper, Dartmouth 1956, Perceptron 1958, *Perceptrons* book 1969, Lighthill Report 1973, backpropagation popularised 1986, AlexNet/ImageNet 2012, Transformer 2017.
- **Concepts (12):** Turing test, symbolic AI, perceptron, neural network, backpropagation, machine learning, deep learning, attention, Transformer, LLM, tool calling, agent.
- **Papers (6):** On Computable Numbers, Computing Machinery and Intelligence, Dartmouth proposal, Rosenblatt 1958, Rumelhart–Hinton–Williams 1986, Attention Is All You Need.
- **Path (1):** From Turing to Agents.

About 35 entities, every one linked to several others. This exercises every template, the graph builder, the timeline and governance at a scale one person can verify properly.

---

## 12. Decisions (resolved 2026-11-28)

All four were approved by the project owner:
1. Taxonomy changes in section 2: approved.
2. Astro as the framework: approved (see `docs/decisions/0001-astro-static-site.md`).
3. Repository: the existing `phani0526/phani-ai-journey`. Earlier contents are preserved on the `old` branch; `main` restarted with this foundation. The GitHub Pages base path is therefore `/phani-ai-journey/`.
4. Minimum connected core (section 11) as the Stage 3–4 target: approved.

Implementation notes for the skeleton:
- Section 9.5's `src/data/vocab/` YAML became a typed TypeScript module, `src/data/vocab.ts`, so the vocabularies are type-checked and imported directly by the schemas.
- `paths` and `dispatches` collections are not created yet; they arrive with Stages 4 and later.
- `/graph.json` is emitted on every build, which also validates every edge in the content set, drafts included.

## 13. Expanded vision: an encyclopedia of AI built to last (added 2026-11-28)

The project owner widened the ambition: a Wikipedia-scale encyclopedia of AI covering every historical event, AI and ML concept and standard tool (PyTorch and similar), with every concept linked to the papers behind it. It should have a hub page for each area of AI, work as a learning resource, and still be relevant in 5 to 10 years. The owner's image for it: "a futuristic AI from 2035 teaching humans all about AI from 1950 till today". This section folds that in. The core architecture (sections 4 to 9) does not change. It gains one entity type, a richer topic model and a set of durability rules.

### 13.1 Scale: breadth through tiers, not through lowering the bar

Wikipedia reaches its breadth with hundreds of thousands of editors. This project has one editor plus AI assistance, so the fact-checking bar has to stay where it is. What changes is how *depth* scales:

| Tier (`depth`) | What it contains | Bar for publication |
|---|---|---|
| `stub` | One-paragraph definition, its links in the graph, at least one source | Definition checked against the source |
| `standard` | Full concept/event/person/paper template at beginner and intermediate levels | All claims cited |
| `full` | All levels, visuals, maths, misconceptions, further reading | Second review pass |

Every concept, tool, person and paper can enter the graph early as a stub, so the *map* covers the whole field long before the *territory* is filled in. Learning paths and the minimum connected core (section 11) decide what gets promoted to `standard` and `full` first. The glossary is simply the list of stubs and summaries.

**Pushback:** stubs created only to "complete" a list, with no definition or source, would make the site look like an AI-generated link farm. The schema already blocks publishing anything without a source. Stubs follow that rule like everything else.

### 13.2 New entity type: Tool (software, frameworks, platforms)

PyTorch, TensorFlow, JAX, CUDA, Hugging Face Transformers, scikit-learn, vector databases and agent frameworks are a different kind of thing from concepts. They are *implementations*: they have developers, releases, licences, a lifecycle and successors. They get their own collection, `tools`, at `/tools/<id>/`.

```yaml
# src/content/tools/pytorch.md
title: PyTorch
kind: framework            # framework | library | platform | language | runtime | compiler | service | protocol-sdk | dataset-hub
summary: Open-source deep learning framework built around tensors and automatic differentiation.
developer: [meta-ai]       # organizations
steward: pytorch-foundation
firstReleased: { start: "2016-09", precision: month }
license: BSD-3-Clause
lifecycle: active          # active | maintenance | deprecated | archived
links: { website: https://pytorch.org, repo: https://github.com/pytorch/pytorch }
implements: [automatic-differentiation, tensor]   # concepts it makes usable
builtOn: [cuda]            # other tools
volatility: evolving
```

Rules for tool pages, so they do not go stale:
- **Explain what the tool is, why it exists, what ideas it implements and where it sits in history.** Do not write API tutorials: they go out of date with every release. Link to the official documentation for usage.
- Version numbers, market share and "most popular" claims only appear inside dated `<AsOf>` blocks.
- `lifecycle` and successor edges (`superseded`) let the site describe dead tools honestly. Theano, Caffe and Chainer are part of the history.

New edges: `implements` (tool → concept, inverse "implemented by") and `built_on` (tool → tool, inverse "used by").

### 13.3 Area hubs: one page for each area of AI

The `topics` collection becomes the **area hub** system, with a two-level hierarchy:

- **Areas** (`level: area`): the 21 domains in section 4.2.
- **Subareas** (`level: subarea`, `parent: <area>`), added when an area grows. For example, deep-learning → architectures, training and optimisation, representation learning. Agentic AI → tool use, memory and context, planning, multi-agent systems, evaluation and operations.

Every hub page follows one template:
1. **What this area is**: a beginner-level explanation.
2. **Why it matters** and how it relates to neighbouring areas.
3. **Map of the area**: subareas and core concepts, drawn as a diagram from the graph.
4. **Start here**: an ordered entry sequence (`startHere`), later a full learning path.
5. **Core concepts** in prerequisite order. The build sorts them using `depends_on` edges.
6. **History**: this area's timeline lane.
7. **Key people, landmark papers, tools.**
8. **Open questions**: what is unresolved, marked as such.

Hub fields: `level`, `parent`, `startHere` (concept refs), `openQuestions` (strings), `related` (other areas).

### 13.4 Durability rules: written to be read in 2035

These become part of `docs/EDITORIAL.md` and, where possible, are enforced by the schema.

1. **Volatility class on every entity** (`editorial.volatility`):

   | Class | Examples | Default review interval |
   |---|---|---|
   | `timeless` | Mathematics, history, a person's past work, a published paper's content | 3 years |
   | `stable` | Backpropagation, CNNs, the Transformer, RLHF as a technique | 2 years |
   | `evolving` | Agent architectures, LLM training recipes, tools | 1 year |
   | `volatile` | Leading models, benchmark records, prices, versions | 6 months; only inside dated `<AsOf>` blocks or dispatches |

   If `reviewBy` is not set, the build works it out from `lastReviewed` plus the class interval.
2. **Ideas before products.** Pages are about mechanisms and ideas. Specific models and products appear as dated examples ("GPT-3 (2020) showed..."), never as the subject of a concept definition.
3. **No floating time words.** "Currently", "recently", "the latest", "state of the art", "today" and "modern" (when it means "now") are not allowed outside an `<AsOf date="...">` block. A lint script flags them. Text about current developments is written the way it will read in 2035: "In 2025, agent frameworks commonly..."
4. **Explain the why and the how, not the numbers.** Parameter counts, compute and benchmark scores always carry dates and sources, and never carry the argument on their own.
5. **History is written as history.** Each concept's historical section ends with a dated "where things stood" line instead of open-ended claims.
6. **Durable infrastructure.** Content is plain Markdown and YAML in git, URLs are stable and type-based, and sources store an `archived` (Wayback Machine) link next to `url` against link rot. Astro is replaceable without touching content.
7. **Open questions are first-class.** Speculation about AGI and the future goes in clearly labelled open-question or debate sections, with named positions and sources. It is never presented as prediction.

### 13.5 The "AI from 2035" framing

A reference that people cite cannot claim to know the future. A literal narrator from 2035 would also turn every unknown into fiction, which is exactly what the governance rules forbid. **Decision (owner, 2026-11-28): deliver the idea through design and voice, with no persona.** The site never claims to speak from the future:
- **Design**: the interface feels like a calm research instrument from the near future. That means a precise grid, technical type, a signal-colour accent, graph and timeline visuals as primary navigation, and no stock "AI brain" imagery.
- **Voice**: the timeless writing rules in 13.4. Explanations are written to be read long after they were written, with every time-bound claim dated.
- **Optional**: a short framing line on the homepage and in learning paths ("a field guide to intelligence, 1950 onward") that sets the tone without fictional claims.

### 13.6 Learning use

This is already supported by layered depth (2.6), prerequisites (`depends_on`), learning paths and hub "Start here" sequences. Additions planned for later stages: a `level` filter across the site, "check your understanding" questions on full-depth concept pages, and client-side progress tracking keyed by entity ID (section 10).

---

### Sources consulted for this document
- Papers with Code closure and redirect to Hugging Face: [hyper.ai news report](https://hyper.ai/en/news/42900), [Juejin report](https://juejin.cn/post/7537593417100492809)
- Astro: [Astro 6 announcement](https://astro.build/blog/astro-6); the npm registry showed Astro 7.4 as current on 2026-11-28, which the scaffold uses
- Paper metadata: [arXiv 1706.03762](https://arxiv.org/abs/1706.03762)
