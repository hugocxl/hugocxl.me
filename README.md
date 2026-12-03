# hugocxl.com

My personal website, hosted at [hugocxl.com](https://hugocxl.com).

Built with [Astro](https://astro.build) and the [@hugocxl stack](https://hugocxl.github.io/stack/):
`@hugocxl/design-system`, `@hugocxl/icons`, `@hugocxl/vectors` and `@hugocxl/sounds`.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static site in dist/ (deployed to GitHub Pages on push to master)
pnpm check    # astro check + npx @hugocxl/ai check
```

Content lives in `src/data/`: `products.ts` (the paid apps), `subscription.ts` (prices, account API), and projects, experience, gear and contact.

- `src/pages/index.astro` is the home page.
- `src/pages/account.astro` is sign-in, billing and downloads. It talks to `api.hugocxl.com` ([hugocxl/account](https://github.com/hugocxl/account)).
- `src/pages/[product].astro` builds one page per paid app. `subdomains/` is a Cloudflare Worker that serves each one at `<app>.hugocxl.com`; deploy it once the zone is on Cloudflare.
