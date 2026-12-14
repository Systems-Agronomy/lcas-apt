// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import rehypeSurvey from './src/plugins/rehype-survey.mjs';
import rehypeBaseLinks from './src/plugins/rehype-base-links.mjs';

// Where the site is served from. For GitHub Pages project sites this is
// https://<org>.github.io/<repo>/  →  SITE = https://<org>.github.io, BASE = /<repo>
const SITE = process.env.SITE_URL ?? 'https://systems-agronomy.github.io';
const BASE = process.env.BASE_PATH ?? '/lcas-apt';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      wrap: false,
    },
    rehypePlugins: [rehypeSurvey, [rehypeBaseLinks, { base: BASE }]],
  },
});
