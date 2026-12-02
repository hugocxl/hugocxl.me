# Agent instructions

<!-- @hugocxl/ai:begin — managed by `npx @hugocxl/ai sync`. Edit outside these markers. -->
## The @hugocxl stack

This project builds its interface with the @hugocxl stack. Follow it exactly, so every agent
working here produces the same result.

| Need | Use | Skill |
| --- | --- | --- |
| Type, color, spacing, layout, pages and components | `@hugocxl/design-system` | `.agents/skills/design-system` |
| Icons that label actions and kinds | `@hugocxl/icons` | `.agents/skills/icons` |
| Illustrations that explain an idea or a state | `@hugocxl/vectors` | `.agents/skills/vectors` |
| Sound and haptic feedback for direct actions | `@hugocxl/sounds` | `.agents/skills/sounds` |

1. Read `.agents/skills/stack/SKILL.md` before any interface work, then the skill of each
   library the task touches.
2. Take icons only from `@hugocxl/icons`, illustrations only from `@hugocxl/vectors`,
   interface sounds only from `@hugocxl/sounds`, and every color, size, space and font from
   `@hugocxl/design-system` tokens. Never add another icon set, illustration, UI kit, theme or
   sound library, and never use emoji or symbol characters as icons.
3. Never guess an icon or vector name. Find it with the search script in its skill.
4. Before you finish, run `npx @hugocxl/ai check` and fix every error.
5. After upgrading a library, run `npx @hugocxl/ai sync` and commit the updated skills.
<!-- @hugocxl/ai:end -->
