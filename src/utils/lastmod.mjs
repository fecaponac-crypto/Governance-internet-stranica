// Last-modified dates for the sitemap (<lastmod>), read straight from the content files so
// astro.config.mjs can use them before content collections exist.
//
// A story's date is the later of: its `date`, its `updated` (set when we add new facts, e.g.
// an "Update" paragraph) and any correction logged for it in data/corrections.yaml.
// Listing pages (home, news, trackers) take the newest date of anything they list.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const FOLDERS = [
  ['src/content/articles', '/news/'],
  ['src/content/columns', '/monday-signal/'],
  ['src/content/opinion', '/opinion/'],
];
// Pages whose content changes whenever a story is published or updated.
const LISTINGS = ['/', '/news/', '/monday-signal/', '/opinion/', '/analysis/', '/deadlines/', '/enforcement/',
  '/legislation/', '/predictions/', '/data-and-ai/', '/topics/'];

const field = (text, name) => text.match(new RegExp(`^${name}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];

/** Corrections per article slug, newest date. */
export function correctionDates(yamlText) {
  const out = {};
  for (const entry of yamlText.split(/^- /m).slice(1)) {
    const date = field(entry, ' *date');
    const article = entry.match(/^\s*article:\s*["']?([\w-]+)/m)?.[1];
    if (date && article && (!out[article] || date > out[article])) out[article] = date;
  }
  return out;
}

/** The last-modified date of one story from its file text (front matter) and its corrections. */
export function storyLastmod(text, corrected) {
  const front = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  if (/^(draft|sample):\s*true/m.test(front)) return undefined;
  return [field(front, 'date'), field(front, 'updated'), corrected].filter(Boolean).sort().at(-1);
}

/**
 * Map of absolute URL -> YYYY-MM-DD for every story and listing page; stories dated in the future are left out.
 * @param {string} root
 * @param {string} site
 * @param {string} [today]
 * @returns {Record<string, string>}
 */
export function lastmodMap(root, site, today = new Date().toISOString().slice(0, 10)) {
  const corrPath = join(root, 'data/corrections.yaml');
  const corrections = existsSync(corrPath) ? correctionDates(readFileSync(corrPath, 'utf8')) : {};
  /** @type {Record<string, string>} */
  const map = {};
  let newest = '';
  for (const [folder, prefix] of FOLDERS) {
    const dir = join(root, folder);
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      const slug = file.slice(0, -3);
      const date = storyLastmod(readFileSync(join(dir, file), 'utf8'), corrections[slug]);
      if (!date) continue;
      const published = field(readFileSync(join(dir, file), 'utf8'), 'date');
      if (published > today) continue;
      const when = date > today ? today : date;
      map[`${site}${prefix}${slug}/`] = when;
      if (when > newest) newest = when;
    }
  }
  if (newest) for (const path of LISTINGS) map[`${site}${path}`] = newest;
  return map;
}
