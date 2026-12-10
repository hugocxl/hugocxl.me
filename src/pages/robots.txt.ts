import type { APIRoute } from 'astro'
import { ORIGIN, robotsTxt } from '../lib/seo'

export const GET: APIRoute = () => new Response(robotsTxt(ORIGIN))
