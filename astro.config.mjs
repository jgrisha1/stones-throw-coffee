// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Single source of truth for the deploy base path. Used for Astro's
// `base`.
// Root '/' for the Cloudflare Pages custom-domain deploy (was
// '/stones-throw-coffee' under the old GitHub Pages project subpath).
const BASE = '/';

// Primary custom domain served by Cloudflare Pages. The sitemap, canonical
// URLs, and Open Graph URLs are all generated from this value.
//
// Main domain: stonesthrowknoxville.com (Active in this Pages account). The
// other owned domains — soknostonesthrow.com and stonesthrowknox.com — 301
// redirect here via Cloudflare Redirect Rules so links and SEO consolidate.
// (stonesthrowcoffeeco.com is stuck in a separate, inaccessible Cloudflare
// account and is not used.)
export default defineConfig({
  site: 'https://stonesthrowknoxville.com',
  base: BASE,
  // Keep a space where source lines wrap between words and links. Astro 7's
  // default ('jsx') drops it and glues the words together.
  compressHTML: true,
  integrations: [sitemap()],
});
