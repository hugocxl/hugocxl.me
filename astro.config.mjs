import { copyFileSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { defineConfig } from 'astro/config'

// The recordings @hugocxl/design-system/sounds.js plays. They are copied into public/sounds
// (git-ignored) so the bundled page can load them from /sounds/.
const SOUNDS = [
  'hi75-medium',
  'uhk-soft',
  'hi75-knob',
  'guitar-toggle-on',
  'guitar-toggle-off',
  'tonal-on',
  'synth-on',
  'tonal-off'
]

const soundAssets = {
  name: 'hugocxl-sounds',
  hooks: {
    'astro:config:setup': () => {
      const require = createRequire(import.meta.url)
      const pkg = dirname(require.resolve('@hugocxl/sounds/package.json'))
      mkdirSync('public/sounds', { recursive: true })
      for (const name of SOUNDS) {
        copyFileSync(join(pkg, 'assets', `${name}.mp3`), `public/sounds/${name}.mp3`)
      }
    }
  }
}

export default defineConfig({
  site: 'https://hugocxl.me',
  integrations: [soundAssets]
})
