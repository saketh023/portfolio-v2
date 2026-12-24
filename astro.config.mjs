import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

export default defineConfig({
  site: 'https://sakeva.tech',
  output: 'static',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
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
