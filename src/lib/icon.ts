import * as strokeIcons from '@hugocxl/icons/js/stroke'

const pascal = (name: string) =>
  name.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase())

/** Inline SVG markup for a Stroke icon from @hugocxl/icons, as a `.ds-icon`. */
export function icon(name: string): string {
  const svg = (strokeIcons as Record<string, string>)[`${pascal(name)}Icon`]
  if (!svg) throw new Error(`Unknown icon: ${name}`)
  return svg
    .trim()
    .replace(
      ' xmlns="http://www.w3.org/2000/svg"',
      ` class="ds-icon" data-icon="${name}" aria-hidden="true"`
    )
    .replace(/\n\s*/g, '')
}
