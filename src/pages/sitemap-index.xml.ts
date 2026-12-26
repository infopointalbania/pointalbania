import type { APIRoute } from 'astro';
import { allPublicUrls } from '../lib/sitemap';

export const prerender = false;

export const GET: APIRoute = () => {
  const count = Math.max(1, Math.ceil(allPublicUrls().length / 1000));
  const entries = Array.from({ length: count }, (_, i) =>
    `  <sitemap><loc>https://pointalbania.com/sitemap-${i}.xml</loc></sitemap>`
  ).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
