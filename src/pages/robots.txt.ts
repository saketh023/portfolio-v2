import type { APIRoute } from 'astro';
import { indexable, siteUrl } from '../data/site';

export const GET: APIRoute = () => {
  // Crawlers need access to the HTML to see the preview's noindex directive.
  const directives = ['User-agent: *', 'Allow: /'];
  if (indexable) directives.push(`Sitemap: ${siteUrl}/sitemap-index.xml`);
  return new Response(directives.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
