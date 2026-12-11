# Agent instructions

Hugo's site at hugocxl.com: a static Astro site in `@hugocxl/design` markup, light and dark. Every
page but the legal ones is a `ds-bento` grid of cards with text sections between rows of cards.

## Layout

- `src/pages/index.astro`: the home page: my one line beside one picture (the studio's apps on a
  desktop), then its three parts in words (Vitruve, the studio, Madrid Tech Valley).
- `src/pages/about.astro`: about me, with experience and the gear photos.
- `src/pages/studio.astro` (`/studio`): the studio, all my engineering work outside Vitruve: the
  screen in the hero, the paid apps with one picture each (`studio` in `products.ts`), then open
  source (free apps, and libraries in the same order as the GitHub profile
  README, hugocxl/hugocxl). `/open-source` is a `Moved` page to `/studio#open-source`.
- `src/pages/studio/subscription.astro` (`/studio/subscription`): sign-in, billing and downloads
  for the hugocxl.com subscription. It talks to api.hugocxl.com (hugocxl/api.hugocxl.com).
  Privacy and terms live beside it in `src/pages/studio/`. The old `/subscription` addresses are
  `Moved` pages that keep the query and hash, because the API and released apps still open them,
  and `/studio` forwards `?code=`, `?error=`, `?checkout=` and `#access`: keep both.
- `src/pages/[product].astro`: one page per paid app (`hugocxl.com/<app>/`).
- `src/data/`: all content (`products.ts`, `subscription.ts`, `profile.ts`, `projects.ts`,
  `site.ts`).
- `src/lib/seo.ts`: what search engines and AI assistants read, all built from `src/data`:
  JSON-LD (pass `structured` to `Base`), `robots.txt`, `sitemap.xml` and `llms.txt`. The main
  site's are `src/pages/*.txt.ts` and `sitemap.xml.ts`; each app's are in `src/pages/[product]/`,
  built at `hugocxl.com/<app>/` and served at the root of its subdomain by the worker. A new page
  joins the sitemap on its own; add it to `siteLlmsTxt` by hand. State no fact there that the
  pages do not state.
- `subdomains/`: the Cloudflare Worker `hugocxl-subdomains`. It serves `<app>.hugocxl.com` from
  `hugocxl.com/<app>/` and redirects old names (screen-director → screencap). Each subdomain is
  its own site to search engines: the app page's canonical is the subdomain, and the main sitemap
  leaves `hugocxl.com/<app>/` out. No workflow deploys it: after a change, run
  `npx wrangler deploy` from that folder by hand.
- `scripts/shots/`: the product pictures. `node scripts/shots/compose.mjs [app]` renders them into
  `src/assets/apps/` from the screenshot library in `scripts/shots/library/<app>/` (the PNGs are
  gitignored and large; `SHOTS_LIBRARY=<folder>` reads them from elsewhere) on two wallpapers it
  draws itself (mesh gradients from the colours in `shots.mjs`), with the iPhone frames in `devices/`. Shot layouts are
  in `shots.mjs`. A product page has three pictures: the screen in the hero, a close-up and a
  picture on the wallpaper. Pictures on a wallpaper come as `-light` and `-dark` files, shown by
  theme through `src/components/Picture.astro`. The home page's picture is `site/desk` and the
  studio's are `studio/*`: they show several apps, so their layers name their own `app`. The `social` canvas is the
  link preview (og:image, 1200×630): one per app and `site/social` for every other page.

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
   Internal links end in a slash (`/studio/`), the address GitHub Pages serves.
3. Sentence case, plain words, one accent phrase, no emoji or symbol characters as icons.
4. Before you finish, run `pnpm check` and `pnpm build`.

## Commits

`main` is the default branch. Husky runs lint-staged (Biome) before each commit; there is no
commit-message hook, but use `Changed: <One user-facing sentence.>` like Hugo's other repos.
