import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sakeva.tech',
  output: 'static',
  redirects: {
    '/experience': '/#experience',
    '/projects': '/#projects',
    '/contact': '/#contact',
  },
  integrations: [react(), sitemap({
    filter: url => !/^\/(experience|projects|contact)\/?$/.test(new URL(url).pathname),
  })],
  vite: { plugins: [tailwindcss()] },
});
