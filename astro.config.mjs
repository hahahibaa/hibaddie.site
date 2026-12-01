// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hibaddie.co',
  output: 'static',
  // the finger page lives at its collection slug; keep the short URL working too
  redirects: {
    '/projects/soft-finger': '/projects/soft-finger-sim/',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'dark',
    },
  },
});
