# Agent instructions

## The look

This site is one Astro page in `@hugocxl/design` markup, the same look as the Tab site
(https://hugocxl.github.io/tab/).

| Need | Use |
| --- | --- |
| Type, color, spacing, page recipes and `ds-*` classes | `@hugocxl/design` (`node_modules/@hugocxl/design/DESIGN.md`) |
| Voice and copy | `node_modules/@hugocxl/design/BRAND.md` |
| Icons before nav items and buttons | `@hugocxl/icons`, Stroke, through `src/components/Icon.astro` |

1. Build every block from the `ds-*` classes in `src/layouts/Base.astro` and
   `src/pages/index.astro`. The site has no CSS of its own; add none.
2. Content lives in `src/data/`. Private projects have no link until they are public.
3. Sentence case, plain words, one accent phrase, no emoji or symbol characters as icons.
4. Before you finish, run `pnpm build`.
