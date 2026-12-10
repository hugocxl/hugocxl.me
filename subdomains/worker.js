// Serves each product page at <app>.hugocxl.com while the site stays one static build at
// hugocxl.com (GitHub Pages). The page is fetched from hugocxl.com/<app>/; its assets come from
// the same build; any other path goes to the main site. Each subdomain is a site of its own to
// search engines and AI assistants, so its robots.txt, sitemap.xml and llms.txt are the app's
// (built at hugocxl.com/<app>/), not the main site's.
export const APPS = {
  'filmatte.hugocxl.com': 'filmatte',
  'macbox.hugocxl.com': 'macbox',
  'screencap.hugocxl.com': 'screencap',
  'superroutine.hugocxl.com': 'superroutine'
}
export const ORIGIN = 'https://hugocxl.com'
/** Old product subdomains, sent to the app's new one with the same path. */
export const RENAMED = {
  'screen-director.hugocxl.com': 'screencap.hugocxl.com'
}

/** Files every host answers at its root with its own copy, built at hugocxl.com/<app>/. */
export const OWN_FILES = ['/robots.txt', '/sitemap.xml', '/llms.txt']

/** Where a request on a product subdomain is answered from: { proxy } or { redirect }. */
export function route(host, pathname, search = '') {
  if (RENAMED[host])
    return { redirect: `https://${RENAMED[host]}${pathname}${search}` }
  const app = APPS[host]
  if (!app) return { redirect: `${ORIGIN}${pathname}${search}` }
  if (pathname === '/') return { proxy: `${ORIGIN}/${app}/` }
  // One address per page: the page is the root, never /index.html.
  if (pathname === '/index.html')
    return { redirect: `https://${host}/${search}` }
  if (OWN_FILES.includes(pathname))
    return { proxy: `${ORIGIN}/${app}${pathname}` }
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
