---
name: design-system
description: Use @hugocxl/design-system for the look of every @hugocxl website, page and interface — type, color, spacing, layout, page recipes and the thirteen components. Covers reading the full definition (DESIGN.md), planning a page, rendering components exactly, and using the tokens from plain HTML, Tailwind, CSS, Sass or JavaScript. Use it whenever you create, style or review a page, a screen or a component.
---

# @hugocxl/design-system

The signature shared by every @hugocxl project, after Luma's design system: a pale canvas with a
soft accent glow, a plain top bar, compact Allo type, hairline cards with 12px corners, 8px
buttons (inverted primary, translucent secondary with an arrow), Luma's palette value for value with cranberry as the one accent, Allo for every word (no monospace), quiet line
vectors, rounded Stroke icons and real tactile sounds. Light and true-black dark, accessible by default. The brand it expresses (voice, naming,
values) is in `@hugocxl/brand`.

## Read the definition first

`DESIGN.md` defines the system completely; anything it does not describe is not part of the
system. Read it before building or changing any page. It ships in the package:

- In a project: `node_modules/@hugocxl/design-system/DESIGN.md`
- Otherwise: `../../DESIGN.md` from this skill's directory

Its YAML front matter holds every token value. Its body holds the colors, type scale, layout,
page recipes, the markup of each component, and the rules.

## Build a page

1. **Pick a recipe** (`home`, `article`, `docs`, `changelog`, `pricing`, `contact`). It fixes
   the layout and the order of components.
2. **Write a page plan** for anything beyond a trivial page: JSON that validates against
   `@hugocxl/design-system/plan.schema.json`, naming the recipe, the layout and every block
   with its content. Check the block order against the recipe.
3. **Render each block** by copying the component's markup from DESIGN.md exactly. Change only
   text, links, IDs and the names of vectors and icons.
4. **Fill figures and icons** from `@hugocxl/vectors` and `@hugocxl/icons` (see their skills),
   never from anything else.
5. **Verify** at 320, 760, 761 and 1440 px wide in both themes.

Never invent copy, links, numbers, quotes or logos the brief does not supply. If a required
input is missing, ask for it.

## Install

```sh
npm install @hugocxl/design-system @hugocxl/icons @hugocxl/vectors @hugocxl/sounds
```

| Stack | Use |
| --- | --- |
| Static HTML (the reference) | Serve `system/` from the package. Load `system/ds.css` and `system/theme.js` in the head, and `system/ds.js` and `system/sounds.js` (with an import map for `@hugocxl/sounds`) as modules. Body: `class="ds"` and the recipe's `data-layout`. |
| Tailwind v4 | `@import "@hugocxl/design-system/tailwind";` |
| Tailwind v3 | `presets: [require('@hugocxl/design-system/tailwind-preset')]` |
| Plain CSS | `@hugocxl/design-system/fonts.css` and `@hugocxl/design-system/tokens.css` (custom properties `--ds-<role>`) |
| Sass | `@use "pkg:@hugocxl/design-system/scss";` |
| JavaScript | `import { tokens } from '@hugocxl/design-system/tokens'` or `@hugocxl/design-system/tokens.json` |

In Tailwind, use only the token utilities (`bg-canvas`, `text-ink`, `text-muted`,
`text-reading`, `p-space-5`, `rounded-media`, `max-w-measure`…). Never Tailwind's default
palette, font sizes, spacing or radii (`bg-blue-500`, `text-xl`, `p-4`, `rounded-lg`).

The theme follows the reader's preference and switches with `data-theme="light|dark"` on
`<html>`; `system/theme.js` sets it before the first paint.

## Rules that matter most

The full list is in DESIGN.md under "Do's and Don'ts". The ones agents break most often:

- **Tokens only.** No color, font, size, weight, radius or spacing value that is not a token.
  No hex values in components.
- **Cranberry points at things:** one hero phrase (`.ds-accent`), one status dot, up to three
  figure annotations (`.ds-note`), the focus ring and the page glow. It never means
  "clickable": links, the primary button and the secondary button (`.ds-more`) are ink. Never on body text, headings, backgrounds, rules,
  icons or figures.
- **Hue and status colors only on icons and dots**, and the words beside them always say what
  the color means.
- **Display size only in the hero**, nothing else larger than the title, nothing bolder than
  600. Sentence case. Left-aligned text; only the column is centered.
- **Flat with cards.** Group with space, hairlines and cards (`surface`, a `rule` edge, 12px
  corners). No blur, shadows, emoji or stock imagery; the only gradient is the page glow.
- **One filled button per page.**
- **Icons** use the Stroke style, sit only in links, the button, meta labels and icon buttons,
  and never replace words.
- **Figures** are vectors from `@hugocxl/vectors` in `figure-wide` or `figure-grid`, chosen for
  their meaning and named in the caption. Every home page has at least one.
- **Sounds** come from `system/sounds.js` and `@hugocxl/sounds` only: every control plays its
  role's recording, the masthead has the sound switch, and nothing plays for hover or page load.
- **Accessible:** every icon button has an `aria-label`, every field a visible label, every
  image `alt` text, and every vector keeps its `title`.

## App screens and other stacks

For an app screen, a component library or anything that is not one of the six page recipes,
use the same tokens and rules: the reading scale, the spacing steps, the color roles, flat
surfaces with `rule` hairlines, Stroke icons and the accent budget. Reuse a component's
markup and classes from DESIGN.md wherever one fits instead of inventing a new one.

For a tool people work in (an editor, a console, an inspector), follow **Product interfaces**
in DESIGN.md: compact density (13pt reading, 28pt targets), one canvas divided into panes by
hairlines with no corners or gaps, labels on pane headers, selection and on states on
`surface` in `ink`, the accent only on an instrument's live mark, hues on data marks only, and
optional @hugocxl/sounds. Controls follow **Material** in DESIGN.md, after minimal audio plugins:
caps people touch sit a hair above the chassis (a hairline and one soft shadow), wells that hold
values sit a shade below, instruments are drawn in ink, and layout stays flat. Product
interfaces use one text size, the reading size; only the title and display figures differ. In SwiftUI, build it from the `Components` library with
`.dsTheme().dsDensity(.compact)` at the root.

## Check your work

- The page follows its recipe's component order, and every component's markup matches DESIGN.md.
- No value outside the tokens, no Tailwind default palette or scale.
- The accent only in its places (hero phrase, status dot, annotations, focus); no shadow, gradient or emoji.
- Icons come from `@hugocxl/icons` (Stroke) and figures from `@hugocxl/vectors`.
- The page works at 320, 760, 761 and 1440 px in light and dark.

Reference page: https://hugocxl.github.io/stack/design-system/
