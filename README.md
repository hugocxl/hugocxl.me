# hugocxl.com

My personal website, hosted at [hugocxl.com](https://hugocxl.com).

Built with [Astro](https://astro.build) and the @hugocxl libraries (<https://github.com/hugocxl>):
`@hugocxl/design`, `@hugocxl/icons`, `@hugocxl/vectors` and `@hugocxl/sounds`.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static site in dist/ (deployed to GitHub Pages on push to main)
pnpm check    # astro check + npx @hugocxl/ai check
```

Content lives in `src/data/`: `products.ts` (the paid apps), `subscription.ts` (prices, subscription API), and projects, experience, gear and contact.

- `src/pages/index.astro` is the home page.
- `src/pages/studio.astro` (`/studio`) is sign-in, billing and downloads for the subscription. `/account`, `/subscription` and its privacy and terms pages redirect there, keeping the query and hash. It talks to `api.hugocxl.com` ([hugocxl/api.hugocxl.com](https://github.com/hugocxl/api.hugocxl.com)).
- `src/pages/[product].astro` builds one page per paid app. `subdomains/` is a Cloudflare Worker that serves each one at `<app>.hugocxl.com`. Deploy it with `npx wrangler deploy` from that folder.
