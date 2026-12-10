import type { APIRoute } from 'astro'
import { siteLlmsTxt } from '../lib/seo'

export const GET: APIRoute = () => new Response(siteLlmsTxt())
