import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse as parseYaml } from 'yaml';
import {
  CATEGORY_IDS,
  COLUMN,
  CONTENT_FORMATS,
  CONTENT_TYPES,
  ENFORCEMENT_ACTIONS,
  ENFORCEMENT_FRAMEWORKS,
  LEGISLATION_ENDINGS,
  LEGISLATION_STAGES,
  PREDICTION_STATUSES,
  STATUS_IDS,
} from './data/site';
import { INSTITUTION_IDS } from './data/institutions';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    // Original publication date of the news (not our publication date).
    date: z.coerce.date(),
    // When we last added new facts (an "Update" paragraph); shown as "Updated" and sent to search engines.
    updated: z.coerce.date().optional(),
    // One-sentence standfirst shown on cards and under the headline.
    dek: z.string(),
    whyItMatters: z.string(),
    categories: z.array(z.enum(CATEGORY_IDS)).min(1),
    // Institutions that acted in the story (decided, fined, published, adopted).
    institutions: z.array(z.enum(INSTITUTION_IDS)).default([]),
    whoShouldCare: z.array(z.string()).min(1),
    importance: z.number().int().min(1).max(5),
    type: z.enum(CONTENT_TYPES),
    // News unless the piece is someone's view or advice; see CONTENT_FORMATS.
    format: z.enum(CONTENT_FORMATS).default('News'),
    byline: z.object({ name: z.string(), role: z.string().optional() }).optional(),
    region: z.string().optional(),
    // Where the development stands, e.g. {stage: 'In negotiation', detail: 'Parliament has yet to vote'}.
    status: z.object({ stage: z.enum(STATUS_IDS), detail: z.string().max(100).optional() }).optional(),
    // Concrete checks for practitioners, drawn from the sources (importance 4–5 only).
    whatToCheck: z.array(z.string()).max(3).default([]),
    // Laws and rules the story is about (ids in data/legislation.yaml); feeds /legislation/.
    legislation: z.array(z.string()).default([]),
    // Fines, settlements, rulings, orders, investigations and complaints; feeds /enforcement/.
    enforcement: z
      .object({
        // Case id shared by every story about the same matter (complaint → investigation → fine → appeal).
        case: z.string().regex(/^[a-z0-9-]+$/).optional(),
        action: z.enum(ENFORCEMENT_ACTIONS),
        authority: z.string(),
        parties: z.string(),
        amount: z.number().positive().optional(),
        currency: z.string().length(3).optional(),
        law: z.string().optional(),
        framework: z.enum(ENFORCEMENT_FRAMEWORKS),
        jurisdiction: z.string(),
        // Date of the decision, filing or announcement.
        date: z.coerce.date(),
        // True when the sources say this step ends the matter (appeal waived, final judgment).
        final: z.boolean().default(false),
      })
      .optional(),
    // Dates that matter (application dates, consultation deadlines); feeds /deadlines/.
    deadlines: z.array(z.object({ date: z.coerce.date(), what: z.string().max(120) })).default([]),
    sources: z
      .array(
        z.object({
          name: z.string(),
          title: z.string(),
          url: z.url(),
          primary: z.boolean().default(false),
        }),
      )
      .min(1),
    // Where the editor found the story (e.g. a newsletter); credited, not used as the source.
    via: z.object({ name: z.string(), url: z.url() }).optional(),
    related: z.array(z.string()).default([]),
    // News card: the key fact in large type plus a short caption.
    card: z
      .object({
        figure: z.string().max(22),
        caption: z.string().max(90),
      })
      .optional(),
    // Sample content created for the preview; hidden once preview mode ends.
    sample: z.boolean().default(false),
    draft: z.boolean().default(false),
    // Editor's pin: keep this story as the homepage lead until (and including) this date.
    featuredUntil: z.coerce.date().optional(),
  }),
});

// The Monday Signal: the editor's weekly column (one file per Monday, named YYYY-MM-DD.md).
const columns = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/columns' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    dek: z.string(),
    author: z.string().default(COLUMN.author),
    draft: z.boolean().default(false),
  }),
});

// Editor's Opinion: longer signed essays by the editor (not tied to the weekly column).
const opinion = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/opinion' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    dek: z.string(),
    author: z.string().default(COLUMN.author),
    draft: z.boolean().default(false),
  }),
});

const legislation = defineCollection({
  loader: file('data/legislation.yaml'),
  schema: z.object({
    name: z.string(),
    short: z.string(),
    jurisdiction: z.string(),
    kind: z.string(),
    stage: z.enum([...LEGISLATION_STAGES, ...LEGISLATION_ENDINGS]),
    stageDate: z.coerce.date().optional(),
    stageNote: z.string().optional(),
    summary: z.string(),
    official: z.object({ title: z.string(), url: z.url() }).optional(),
    // Dates set by the law itself (application, transposition, phase-in), from the official text.
    dates: z.array(z.object({ date: z.coerce.date(), what: z.string() })).default([]),
  }),
});

const link = z.object({ title: z.string(), url: z.url() });

const predictions = defineCollection({
  loader: file('data/predictions.yaml'),
  schema: z
    .object({
      claim: z.string(),
      by: z.string(),
      role: z.string().optional(),
      ours: z.boolean().default(false),
      quote: z.string().optional(),
      source: link,
      made: z.coerce.date(),
      due: z.coerce.date(),
      confidence: z.number().int().min(1).max(99).optional(),
      status: z.enum(PREDICTION_STATUSES).default('open'),
      resolved: z.coerce.date().optional(),
      evidence: link.optional(),
      note: z.string().optional(),
      categories: z.array(z.enum(CATEGORY_IDS)).default([]),
    })
    .refine((p) => !p.ours || p.confidence !== undefined, { message: 'our predictions need a confidence' })
    .refine((p) => p.ours || !!p.quote, { message: "others' predictions need the quoted words" })
    .refine((p) => p.status === 'open' || (p.resolved && p.evidence), {
      message: 'a judged prediction needs resolved and evidence',
    }),
});

// The source catalogue (data/sources.yaml), listed on /methodology/.
const sources = defineCollection({
  loader: file('data/sources.yaml', { parser: (text) => parseYaml(text).sources }),
  schema: z.object({
    name: z.string(),
    url: z.string(),
    method: z.enum(['rss', 'scrape', 'manual']),
    type: z.string(),
    section: z.enum(['core', 'broad']),
    reliability: z.number().int(),
    priority: z.string(),
    active: z.boolean().default(true),
  }),
});

const corrections = defineCollection({
  loader: file('data/corrections.yaml'),
  schema: z.object({ date: z.coerce.date(), article: z.string(), what: z.string() }),
});

export const collections = { articles, columns, opinion, predictions, sources, corrections, legislation };
