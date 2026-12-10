// hugocxl.com's own pages. Each app has its own sitemap, served on its subdomain.
import type { APIRoute } from 'astro'
import { sitemapXml, sitePages } from '../lib/seo'

export const GET: APIRoute = () => new Response(sitemapXml(sitePages()))
