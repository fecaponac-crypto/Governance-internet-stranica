// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import sitemap from '@astrojs/sitemap';
import * as pagefind from 'pagefind';
import { lastmodMap } from './src/utils/lastmod.mjs';

const SITE_URL = 'https://datagovernancesignal.com';
// <lastmod> per page, so search engines recrawl stories we update or correct.
const LASTMOD = lastmodMap(fileURLToPath(new URL('.', import.meta.url)), SITE_URL);

/**
 * Builds the Pagefind search index as part of `astro build`, so search works
 * whatever build command the host runs.
 * @returns {import('astro').AstroIntegration}
 */
function pagefindIndex() {
  return {
    name: 'pagefind-index',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const site = fileURLToPath(dir);
        const { index, errors } = await pagefind.createIndex({});
        if (!index) throw new Error(`Pagefind: ${errors.join(', ')}`);
        const added = await index.addDirectory({ path: site });
        if (added.errors.length) throw new Error(`Pagefind: ${added.errors.join(', ')}`);
        await index.writeFiles({ outputPath: `${site}pagefind` });
        await pagefind.close();
        logger.info(`Indexed ${added.page_count} pages`);
      },
    },
  };
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  // Removed duplicates: the old address sends readers to the story we kept.
  redirects: {
    '/news/hackers-take-at-least-40-us-state-unemployment-systems-offline-in-atta/':
      '/news/kansas-says-an-ai-agent-took-personal-data-from-its-unemployment-system/',
    '/news/us-court-blocks-dhs-and-doj-from-sending-likely-noncitizen-voter-lists-to/':
      '/news/us-court-halts-dhs-and-doj-transmission-of-likely-noncitizen-voter-lis/',
  },
  integrations: [
    sitemap({
      serialize(item) {
        const lastmod = LASTMOD[item.url];
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    pagefindIndex(),
  ],
});
