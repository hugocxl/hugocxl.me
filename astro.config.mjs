import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://hugocxl.com',
  // Products that changed their name keep their old page path.
  redirects: {
    '/screen-director': '/screencap'
  }
})
