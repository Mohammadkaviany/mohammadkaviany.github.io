import { getCollection } from 'astro:content';
import { path } from '../lib/paths';
import type { APIRoute } from 'astro';
export const GET: APIRoute = async ({ site }) => {
  const projects = await getCollection('projects');
  const articles = (await getCollection('insights')).filter(a => !a.data.draft);
  const routes = ['', 'projects/', 'insights/', ...projects.map(p => `projects/${p.id}/`), ...articles.map(a => `insights/${a.id}/`)];
  const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const urls = routes.map(r => `<url><loc>${escape(new URL(path(r), site).href)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
