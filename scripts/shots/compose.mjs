#!/usr/bin/env node
// Composes the product images in src/assets/apps/<app>/ from raw captures in
// scripts/shots/raw/<app>/ and the device frames in scripts/shots/devices/
// (from Screencap's Resources/Mockups, with its measured screen geometry).
// Each shot is an HTML page rendered by headless Chrome at 2x, then saved as JPEG.
//
//   node scripts/shots/compose.mjs              # every shot
//   node scripts/shots/compose.mjs filmatte     # one app (or a shot name prefix: filmatte/hero)

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { SHOTS } from './shots.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '../..')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

/** Canvas sizes in CSS px; rendered at 2x. Match the ds-gallery tiles (16:9 wide, 5:4 half). */
const CANVAS = { wide: [1600, 900], half: [1000, 800] }

/** Frame geometry in frame-image pixels, from Screencap's MockupCatalog.swift. */
const DEVICES = {
  macbook: {
    file: 'macbook-pro-16-silver.png',
    size: [4893, 3164],
    content: [455, 475, 3984, 2433],
    screen: [817, 530, 3260, 2105],
    radius: 29
  },
  iphone: {
    file: 'iphone-17-pro-{color}.png',
    size: [1508, 3278],
    content: [95, 280, 1319, 2718],
    screen: [152, 329, 1204, 2621],
    radius: 183
  }
}

const url = path => pathToFileURL(path).href
const raw = (app, name) => {
  const path = join(here, 'raw', app, name)
  if (!existsSync(path)) throw new Error(`Missing capture ${app}/${name}`)
  return url(path)
}

/** Fine grain over the gradients so they never band. */
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>'
)}")`

/** The backdrop: black, with a soft glow in the app's colour behind the subject. */
function stage(shot, [w, h]) {
  const [r, g, b] = shot.tint
  const [gx, gy] = shot.glow ?? [50, 58]
  return `
    background:
      radial-gradient(62% 66% at ${gx}% ${gy}%, rgb(${r} ${g} ${b} / .62), rgb(${r} ${g} ${b} / .2) 48%, transparent 78%),
      radial-gradient(45% 18% at 50% 96%, rgb(${r} ${g} ${b} / .22), transparent 80%),
      radial-gradient(120% 90% at 50% 0%, #141416 0%, #050506 60%, #000 100%);
    width: ${w}px; height: ${h}px;`
}

/** A device: screen image under the frame, placed by the frame's opaque content box. */
function device(kind, { src, x, y, width, color = 'silver', shadow = true, z = 1, rotate = 0 }) {
  const d = DEVICES[kind]
  const s = width / d.content[2]
  const left = x - d.content[0] * s
  const top = y - d.content[1] * s
  const [sx, sy, sw, sh] = d.screen
  const frame = url(join(here, 'devices', d.file.replace('{color}', color)))
  return `
    <div class="device" style="left:${left}px;top:${top}px;width:${d.size[0] * s}px;height:${d.size[1] * s}px;z-index:${z};transform:rotate(${rotate}deg)">
      ${shadow ? `<div class="contact ${kind}" style="left:${(d.content[0] + d.content[2] * 0.08) * s}px;width:${d.content[2] * 0.84 * s}px;top:${(d.content[1] + d.content[3]) * s - (kind === 'iphone' ? 40 : 10) * s}px"></div>` : ''}
      <img class="screen" src="${src}" style="left:${sx * s}px;top:${sy * s}px;width:${sw * s}px;height:${sh * s}px;border-radius:${d.radius * s}px">
      <img class="frame" src="${frame}">
    </div>`
}

/**
 * A window capture placed so `focus` (capture px) lands on `into` (canvas px).
 * The capture keeps its macOS corners; `fade` feathers the edges it bleeds off.
 */
function zoomed({ src, size, focus, into, radius = 32, fade = [], fadeFrom = 72, z = 2 }) {
  const [fx, fy, fw] = focus
  const [ix, iy, iw] = into
  const s = iw / fw
  if (s * 2 > 1.02) throw new Error(`zoom ${(s * 2).toFixed(2)}x upscales the capture; widen focus to at least ${iw * 2}px`)
  const masks = fade.map(side => `linear-gradient(to ${side}, #000 ${fadeFrom}%, transparent 97%)`)
  const mask = masks.length ? `mask-image:${masks.join(',')};mask-composite:intersect;` : ''
  return `
    <div class="fade" style="z-index:${z};${mask}">
      <div class="window" style="left:${ix - fx * s}px;top:${iy - fy * s}px;width:${size[0] * s}px;height:${size[1] * s}px;border-radius:${radius * s}px">
        <img src="${src}">
      </div>
    </div>`
}

function page(shot) {
  const [w, h] = CANVAS[shot.canvas ?? 'wide']
  const body = shot.layers.map(layer => {
    const src = raw(shot.app, layer.src)
    if (layer.type === 'macbook' || layer.type === 'iphone') return device(layer.type, { ...layer, src })
    if (layer.type === 'window') return zoomed({ ...layer, src })
    throw new Error(`Unknown layer ${layer.type}`)
  })
  // Devices that run off the bottom edge sink into the black instead of being cut.
  if (shot.sink) body.push(`<div style="position:absolute;inset:0;z-index:40;background:linear-gradient(to bottom, transparent ${shot.sink}%, #000 99%)"></div>`)
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    * { margin: 0; box-sizing: border-box }
    html, body { overflow: hidden; background: #000 }
    .stage { position: relative; overflow: hidden; ${stage(shot, [w, h])} }
    .stage::after { content: ''; position: absolute; inset: 0; background: ${GRAIN}; opacity: .035; mix-blend-mode: screen; pointer-events: none; z-index: 50 }
    .device { position: absolute }
    .device .screen { position: absolute; object-fit: cover; object-position: top; background: #000 }
    .device .frame { position: absolute; inset: 0; width: 100%; height: 100% }
    .device .contact { position: absolute; height: 5%; border-radius: 50%; background: rgb(0 0 0 / .85); filter: blur(18px); transform: translateY(-40%) }
    .device .contact.iphone { height: 3%; filter: blur(14px) }
    .fade { position: absolute; inset: 0 }
    .window { position: absolute; overflow: hidden;
      box-shadow: 0 0 0 1px rgb(255 255 255 / .1), 0 2px 6px rgb(0 0 0 / .4), 0 40px 80px -10px rgb(0 0 0 / .75), 0 80px 160px -40px rgb(0 0 0 / .6) }
    .window img { display: block; width: 100%; height: 100% }
  </style></head><body><div class="stage">${body.join('')}</div></body></html>`
}

function render(shot, work) {
  const [w, h] = CANVAS[shot.canvas ?? 'wide']
  const html = join(work, `${shot.name.replaceAll('/', '-')}.html`)
  const png = html.replace(/\.html$/, '.png')
  writeFileSync(html, page(shot))
  execFileSync(CHROME, [
    '--headless=new', '--hide-scrollbars', '--disable-gpu', '--allow-file-access-from-files',
    `--window-size=${w},${h}`, '--force-device-scale-factor=2', '--virtual-time-budget=4000',
    `--screenshot=${png}`, url(html)
  ], { stdio: 'ignore' })
  const out = join(root, 'src/assets/apps', `${shot.name}.jpg`)
  mkdirSync(dirname(out), { recursive: true })
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '90', png, '--out', out], { stdio: 'ignore' })
  return out
}

const filter = process.argv[2]
const work = mkdtempSync(join(tmpdir(), 'shots-'))
try {
  for (const shot of SHOTS.filter(s => !filter || s.name.startsWith(filter))) {
    try {
      console.log(render(shot, work).replace(`${root}/`, ''))
    } catch (error) {
      console.error(`${shot.name}: ${error.message}`)
      process.exitCode = 1
    }
  }
} finally {
  if (!process.env.KEEP) rmSync(work, { recursive: true, force: true })
  else console.log(work)
}
