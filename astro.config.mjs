import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sakeva.tech',
  output: 'static',
  redirects: {
    '/experience': '/#experience',
    '/projects': '/#projects',
    '/contact': '/#contact',
  },
  integrations: [sitemap({
    filter: url => !/^\/(experience|projects|contact)\/?$/.test(new URL(url).pathname),
  })],
  vite: { plugins: [tailwindcss()] },
});
