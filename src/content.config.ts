/**
 * Content model. Every entity type in docs/ARCHITECTURE.md section 4.1 is a
 * collection here, and its schema is validated on every build. Broken
 * cross-references and missing required fields fail the build.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  TOPICS, ERAS, LANES, EDITORIAL_STATUSES, CONFIDENCE, CONCEPT_KINDS,
  EVENT_CATEGORIES, ORGANIZATION_KINDS, SOURCE_TYPES, SOURCE_RELIABILITY,
  DATE_PRECISION, EDGE_TYPES, TOOL_KINDS, TOOL_LIFECYCLE, VOLATILITY,
} from './data/vocab';

// ---------- shared building blocks ----------

const isoDate = z.coerce.date();

/** Dates in history are rarely clean: precision and disputes are first-class. */
const historicalDate = z.object({
  start: z.union([z.string(), z.number()]).transform(String), // YYYY | YYYY-MM | YYYY-MM-DD
  end: z.union([z.string(), z.number()]).transform(String).optional(),
  precision: z.enum(DATE_PRECISION),
  dateNote: z.string().optional(),
});

const topic = z.enum(TOPICS);

/** A citation of a bibliography entry, a paper, or (rarely) another entity. */
const citation = z.object({
  ref: z.string(),             // "hodges-1983" (sources) or "paper/<id>"
  locator: z.string().optional(), // page, chapter, section, timestamp
  note: z.string().optional(),
});

/** Typed reference to any entity: "<singular-type>/<id>", e.g. "concept/transformer". */
const entityRef = z
  .string()
  .regex(/^(concept|event|person|paper|organization|quote|topic|tool)\/[a-z0-9-]+$/, {
    message: 'Entity references look like "concept/transformer" or "person/alan-turing"',
  });

const edge = z.object({
  type: z.enum(Object.keys(EDGE_TYPES) as [keyof typeof EDGE_TYPES, ...(keyof typeof EDGE_TYPES)[]]),
  target: entityRef,
  note: z.string().optional(),
  sources: z.array(citation).default([]),
});

const editorial = z.object({
  status: z.enum(EDITORIAL_STATUSES),
  confidence: z.enum(CONFIDENCE).default('medium'),
  authors: z.array(z.string()).default([]),
  reviewers: z.array(z.string()).default([]),
  created: isoDate.optional(),
  updated: isoDate.optional(),
  lastReviewed: isoDate.nullish(),
  reviewBy: isoDate.nullish(),
  volatility: z.enum(Object.keys(VOLATILITY) as [keyof typeof VOLATILITY, ...(keyof typeof VOLATILITY)[]]).default('stable'),
  changelog: z.array(z.object({ date: isoDate, note: z.string() })).default([]),
});

/** Fields every entity carries. */
const base = {
  title: z.string(),
  summary: z.string().optional(),
  topics: z.array(topic).default([]),
  editorial,
  sources: z.array(citation).default([]),
  relations: z.array(edge).default([]),
  /** Coverage tier (ARCHITECTURE.md 13.1). */
  depth: z.enum(['stub', 'standard', 'full']).default('standard'),
};

/**
 * Publication rule (ARCHITECTURE.md 7.2): a published record needs at least
 * one source and a review date. Applied to every entity schema.
 */
function publishRules<T extends { editorial: { status: string; lastReviewed?: Date | null }; sources: unknown[] }>(
  data: T,
  ctx: z.RefinementCtx,
) {
  const live = data.editorial.status === 'published' || data.editorial.status === 'needs-review';
  if (live && data.sources.length === 0) {
    ctx.addIssue({ code: 'custom', message: 'Published entries need at least one source.', path: ['sources'] });
  }
  if (live && !data.editorial.lastReviewed) {
    ctx.addIssue({ code: 'custom', message: 'Published entries need editorial.lastReviewed.', path: ['editorial', 'lastReviewed'] });
  }
}

const md = (dir: string) => glob({ pattern: '**/*.{md,mdx}', base: `./src/content/${dir}` });

// ---------- collections ----------

const concepts = defineCollection({
  loader: md('concepts'),
  schema: z
    .object({
      ...base,
      kind: z.enum(CONCEPT_KINDS),
      primaryTopic: topic,
      aliases: z.array(z.string()).default([]),
      levels: z.array(z.enum(['beginner', 'intermediate', 'advanced'])).default(['beginner']),
      introducedIn: z.union([reference('papers'), reference('events')]).optional(),
      dependsOn: z.array(reference('concepts')).default([]),
    })
    .superRefine(publishRules),
});

const events = defineCollection({
  loader: md('events'),
  schema: z
    .object({
      ...base,
      shortTitle: z.string().optional(),
      date: historicalDate,
      category: z.enum(EVENT_CATEGORIES),
      eras: z.array(z.enum(ERAS)).min(1),
      lanes: z.array(z.enum(LANES)).default([]),
      location: z.string().optional(),
      people: z.array(z.object({ ref: reference('people'), role: z.string().optional() })).default([]),
      organizations: z
        .array(z.object({ ref: reference('organizations'), role: z.string().optional() }))
        .default([]),
      papers: z.array(reference('papers')).default([]),
      keyIdeas: z.array(reference('concepts')).default([]),
    })
    .superRefine(publishRules),
});

const people = defineCollection({
  loader: md('people'),
  schema: z
    .object({
      ...base,
      fullName: z.string().optional(),
      born: z.object({ date: z.string(), place: z.string().optional() }).optional(),
      died: z.object({ date: z.string(), place: z.string().optional() }).optional(),
      fields: z.array(z.string()).default([]),
      affiliations: z
        .array(
          z.object({
            ref: reference('organizations'),
            from: z.number().optional(),
            to: z.number().optional(),
            role: z.string().optional(),
          }),
        )
        .default([]),
      knownFor: z.array(reference('concepts')).default([]),
      keyWorks: z.array(reference('papers')).default([]),
      images: z
        .array(z.object({ file: z.string(), alt: z.string(), credit: z.string(), license: z.string(), source: z.string() }))
        .default([]),
    })
    .superRefine(publishRules),
});

const papers = defineCollection({
  loader: md('papers'),
  schema: z
    .object({
      ...base,
      authors: z.array(reference('people')).min(1),
      year: z.number().int(),
      firstAvailable: z.string().optional(),
      venue: z.string().optional(),
      identifiers: z
        .object({ arxiv: z.string().nullish(), doi: z.string().nullish(), isbn: z.string().nullish() })
        .default({}),
      links: z.object({ original: z.url().optional(), proceedings: z.url().optional() }).default({}),
      organizations: z.array(reference('organizations')).default([]),
      introduces: z.array(reference('concepts')).default([]),
      problem: z.string().optional(),
      contribution: z.string().optional(),
      followUps: z.array(reference('papers')).default([]),
    })
    .superRefine(publishRules),
});

const organizations = defineCollection({
  loader: md('organizations'),
  schema: z
    .object({
      ...base,
      kind: z.enum(ORGANIZATION_KINDS),
      founded: z.number().int().optional(),
      dissolved: z.number().int().optional(),
      location: z.string().optional(),
      parent: reference('organizations').optional(),
      website: z.url().optional(),
    })
    .superRefine(publishRules),
});

/** Quotes have the strictest rule: exact quotes need a primary-source check to go live. */
const quotes = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/quotes' }),
  schema: z
    .object({
      ...base,
      text: z.string(),
      type: z.enum(['exact', 'paraphrase', 'translation']),
      speaker: reference('people'),
      date: historicalDate.optional(),
      source: citation,
      context: z.string(),
      about: z.array(entityRef).default([]),
      disputed: z.boolean().default(false),
      verification: z
        .object({
          checkedAgainst: z.enum(['primary', 'reliable-secondary']).nullish(),
          checkedBy: z.string().nullish(),
          checkedOn: isoDate.nullish(),
        })
        .default({}),
    })
    .superRefine((data, ctx) => {
      publishRules(data, ctx);
      const live = data.editorial.status === 'published' || data.editorial.status === 'needs-review';
      if (live && data.verification.checkedAgainst !== 'primary' && !data.disputed) {
        ctx.addIssue({
          code: 'custom',
          message: 'A published quote must be checked against a primary source, or be marked disputed.',
          path: ['verification', 'checkedAgainst'],
        });
      }
    }),
});

/** Area hubs (ARCHITECTURE.md 13.3): areas, and subareas with a parent. */
const topics = defineCollection({
  loader: md('topics'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(100),
    level: z.enum(['area', 'subarea']).default('area'),
    parent: reference('topics').optional(),
    icon: z.string().optional(),
    startHere: z.array(reference('concepts')).default([]),
    openQuestions: z.array(z.string()).default([]),
    related: z.array(reference('topics')).default([]),
    editorial,
  }),
});

/** Learning paths: ordered routes through the map (ARCHITECTURE.md 8.1, 13.6). */
const paths = defineCollection({
  loader: md('paths'),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    level: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
    estimatedMinutes: z.number().optional(),
    steps: z.array(z.object({
      ref: entityRef,
      title: z.string().optional(),
      why: z.string(),
    })).min(2),
    editorial,
  }),
});

/** Software, frameworks and platforms (ARCHITECTURE.md 13.2). */
const tools = defineCollection({
  loader: md('tools'),
  schema: z
    .object({
      ...base,
      kind: z.enum(TOOL_KINDS),
      developer: z.array(reference('organizations')).default([]),
      steward: reference('organizations').optional(),
      firstReleased: historicalDate.optional(),
      license: z.string().optional(),
      lifecycle: z.enum(TOOL_LIFECYCLE).default('active'),
      links: z.object({ website: z.url().optional(), repo: z.url().optional(), docs: z.url().optional() }).default({}),
      implements: z.array(reference('concepts')).default([]),
      builtOn: z.array(reference('tools')).default([]),
    })
    .superRefine(publishRules),
});

/** Shared bibliography: one record per book, article, archive or site. */
const sources = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/data/sources' }),
  schema: z.object({
    type: z.enum(SOURCE_TYPES),
    title: z.string(),
    authors: z.array(z.string()).default([]),
    year: z.number().int().optional(),
    publisher: z.string().optional(),
    url: z.url().nullish(),
    archived: z.url().nullish(), // Wayback Machine copy, against link rot
    reliability: z.enum(SOURCE_RELIABILITY),
    note: z.string().optional(),
  }),
});

export const collections = { concepts, events, people, papers, organizations, quotes, topics, tools, sources, paths };

