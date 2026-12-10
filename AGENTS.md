# Agent instructions

Hugo's site at hugocxl.com: a static Astro site in `@hugocxl/design` markup, the same look as the
Tab site (https://hugocxl.github.io/tab/).

## Layout

- `src/pages/index.astro`: the home page.
- `src/pages/about.astro` and `src/pages/open-source.astro`: about me, and my free apps and
  libraries in the same order as the GitHub profile README (hugocxl/hugocxl).
- `src/pages/[product].astro`: one page per paid app (`hugocxl.com/<app>/`), laid out as
  `ds-bento` tiles.
- `src/pages/studio.astro` (`/studio`): sign-in, billing and downloads for the hugocxl.com
  subscription. It talks to api.hugocxl.com (hugocxl/api.hugocxl.com). Privacy and terms live
  under `src/pages/studio/`. The old `/subscription` addresses are `Moved` pages that keep the
  query and hash, because the API and released apps still open them: keep them.
- `src/data/`: all content (`products.ts`, `subscription.ts`, `profile.ts`, `projects.ts`).
- `subdomains/`: the Cloudflare Worker `hugocxl-subdomains`. It serves `<app>.hugocxl.com` from
  `hugocxl.com/<app>/` and redirects old names (screen-director → screencap). No workflow deploys
  it: after a change, run `npx wrangler deploy` from that folder by hand.
- `scripts/shots/`: the product pictures. `node scripts/shots/compose.mjs [app]` renders them into
  `src/assets/apps/` from raw captures in `scripts/shots/raw/<app>/` (gitignored, large, made
  again when needed) on the wallpapers and device frames in the same folder. Shot layouts are in
  `shots.mjs`.

## Commands

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm check    # astro check + npx @hugocxl/ai check
pnpm build    # static site in dist/
```

A push to `main` runs `pnpm check` and `pnpm build` and deploys to GitHub Pages
(`.github/workflows/deploy.yml`). DNS for hugocxl.com is on Cloudflare.

## The look

| Need | Use |
| --- | --- |
| Type, color, spacing, page recipes and `ds-*` classes | `@hugocxl/design` (`node_modules/@hugocxl/design/DESIGN.md`) |
| Voice and copy | `node_modules/@hugocxl/design/BRAND.md` |
| Icons before nav items and buttons | `@hugocxl/icons`, Stroke, through `src/components/Icon.astro` |

1. Build every block from the `ds-*` classes in `src/layouts/Base.astro` and the existing pages.
   The site has no CSS of its own; add none.
2. Content lives in `src/data/`. Private projects have no link until they are public.
3. Sentence case, plain words, one accent phrase, no emoji or symbol characters as icons.
4. Before you finish, run `pnpm check` and `pnpm build`.

## Commits

`main` is the default branch. Husky runs lint-staged (Biome) before each commit; there is no
commit-message hook, but use `Changed: <One user-facing sentence.>` like Hugo's other repos.
