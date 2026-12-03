// Serves each product page at <app>.hugocxl.me while the site stays one static build at
// hugocxl.me (GitHub Pages). The page is fetched from hugocxl.me/<app>/; its assets come from
// the same build; any other path goes to the main site.
export const APPS = {
  'filmatte.hugocxl.me': 'filmatte',
  'macbox.hugocxl.me': 'macbox',
  'screen-director.hugocxl.me': 'screen-director',
  'superroutine.hugocxl.me': 'superroutine'
}
export const ORIGIN = 'https://hugocxl.me'

/** Where a request on a product subdomain is answered from: { proxy } or { redirect }. */
export function route(host, pathname, search = '') {
  const app = APPS[host]
  if (!app) return { redirect: `${ORIGIN}${pathname}${search}` }
  if (pathname === '/' || pathname === '/index.html')
    return { proxy: `${ORIGIN}/${app}/` }
  // Built assets and public files (anything with an extension) are shared with the main site.
  if (pathname.startsWith('/_astro/') || /\.[a-z0-9]+$/i.test(pathname))
    return { proxy: `${ORIGIN}${pathname}${search}` }
  return { redirect: `${ORIGIN}${pathname}${search}` }
}

export default {
  async fetch(request) {
    const url = new URL(request.url)
    const target = route(url.hostname, url.pathname, url.search)
    if (target.redirect) return Response.redirect(target.redirect, 301)
    const response = await fetch(target.proxy, {
      headers: { accept: request.headers.get('accept') ?? '*/*' }
    })
    const headers = new Headers(response.headers)
    headers.delete('set-cookie')
    return new Response(response.body, { status: response.status, headers })
  }
}
