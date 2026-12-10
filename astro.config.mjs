import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://hugocxl.com',
  // Tab's browser panes reach the dev server through this host.
  vite: { server: { allowedHosts: ['localhost.tab-remote'] } },
  // Products that changed their name keep their old page path.
  redirects: {
    '/screen-director': '/screencap/',
    // The account page became the subscription page, now under the studio.
    '/account': '/studio/subscription/'
  }
})
