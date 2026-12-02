# hugocxl.me

My personal website, hosted at [hugocxl.me](https://hugocxl.me).

Built with [Astro](https://astro.build) and the [@hugocxl stack](https://hugocxl.github.io/stack/):
`@hugocxl/design-system`, `@hugocxl/icons`, `@hugocxl/vectors` and `@hugocxl/sounds`.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static site in dist/ (deployed to GitHub Pages on push to master)
pnpm check    # astro check + npx @hugocxl/ai check
```

Content lives in `src/data/` (projects, experience, gear, contact); the page is `src/pages/index.astro`.
