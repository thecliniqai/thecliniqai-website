// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://thecliniqai.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !/\/(404|thank-you)/.test(page) })],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
