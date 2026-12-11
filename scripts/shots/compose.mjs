#!/usr/bin/env node
// Composes the product images in src/assets/apps/<app>/ from the screenshot library in
// scripts/shots/library/<app>/<macos|ios>/ (the PNGs are gitignored; SHOTS_LIBRARY names another
// folder that holds them). A picture sits on one of two wallpapers, soft mesh gradients drawn
// here from the colours in shots.mjs with a fine grain, or on no ground at all (a PNG the tile's
// own surface shows through). The iPhone frames are in scripts/shots/devices/. A shot marked
// `raw` still reads an older capture from scripts/shots/raw/<app>/ (gitignored).
// Each shot is an HTML page rendered by headless Chrome at 2x, then saved as JPEG or PNG.
//
//   node scripts/shots/compose.mjs              # every shot
//   node scripts/shots/compose.mjs filmatte     # one app (or a shot name prefix: filmatte/hero)
//
// Tab's pictures are for Tab's own website (hugocxl/tab, website/): they render only when named,
// into the folder SHOTS_OUT names, and that site encodes them (website/scripts/pictures.sh there).
//   SHOTS_OUT=<folder> node scripts/shots/compose.mjs tab
// Snapshot's (hugocxl/snapshot, website/) work the same way: snapshot/hero, snapshot/setup, and
// snapshot/stage, the desktop its capture preview was rendered with.
// AgentKit's are for its website too (hugocxl/agentkit, website/), the same way:
//   SHOTS_OUT=<folder> node scripts/shots/compose.mjs agentkit

import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { CANVAS, SHOTS, WALLPAPER } from './shots.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '../..')
const LIBRARY = process.env.SHOTS_LIBRARY ? resolve(process.env.SHOTS_LIBRARY) : join(here, 'library')
const OUT = process.env.SHOTS_OUT ? resolve(process.env.SHOTS_OUT) : join(root, 'src/assets/apps')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

/** iPhone frame geometry in frame-image pixels, from Screencap's MockupCatalog.swift. */
const IPHONE = {
  file: 'iphone-17-pro-{color}.png',
  size: [1508, 3278],
  content: [95, 280, 1319, 2718],
  screen: [152, 329, 1204, 2621],
  radius: 183
}

const url = path => pathToFileURL(path).href
function file(...parts) {
  const path = join(here, ...parts)
  if (!existsSync(path)) throw new Error(`Missing ${parts.join('/')}`)
  return url(path)
}
/** A layer names its own `app` when the picture shows more than one. */
function capture(shot, { src, app = shot.app }) {
  if (shot.raw) return file('raw', app, src)
  const path = join(LIBRARY, app, src)
  if (!existsSync(path)) throw new Error(`Missing library/${app}/${src}`)
  return url(path)
}

/**
 * A window capture with its top-left corner at x, y and `width` CSS px wide. Captures cut out of
 * a MacBook screen carry its notch over the title bar; `notch` [x, y, w, h] (capture px) is
 * painted over with the title bar just left of it.
 */
function window({ src, size, x, y, width, radius = 16, notch }) {
  const s = width / size[0]
  const patch = notch
    ? `<div class="patch" style="left:${notch[0] * s}px;top:${notch[1] * s}px;width:${notch[2] * s}px;height:${notch[3] * s}px;background:url('${src}') ${-(notch[0] - notch[2] - 8) * s}px ${-notch[1] * s}px / ${size[0] * s}px ${size[1] * s}px"></div>`
    : ''
  return `
    <div class="window" style="left:${x}px;top:${y}px;width:${width}px;height:${size[1] * s}px;border-radius:${radius * s}px">
      <img src="${src}">${patch}
    </div>`
}

/**
 * An iPhone with its body `width` CSS px wide and its top-left at x, y. The capture fills the
 * screen from the top at full width; phones run off the bottom of the canvas.
 */
function iphone({ src, x, y, width, color = 'deep-blue' }) {
  const d = IPHONE
  const s = width / d.content[2]
  const [sx, sy, sw, sh] = d.screen
  const frame = file('devices', d.file.replace('{color}', color))
  return `
    <div class="device" style="left:${x - d.content[0] * s}px;top:${y - d.content[1] * s}px;width:${d.size[0] * s}px;height:${d.size[1] * s}px">
      <div class="screen" style="left:${sx * s}px;top:${sy * s}px;width:${sw * s}px;height:${sh * s}px;border-radius:${d.radius * s}px;background-image:url('${src}')"></div>
      <img class="frame" src="${frame}">
    </div>`
}

/**
 * A Dock, centred on x with its bottom edge at y: a glass bar of plain tiles with the app's own
 * icon among them when it has one, or the studio's apps (`icons`) in a row. The tiles are neutral
 * shapes, nobody's icons.
 */
function dock({ icon, icons = [icon], x, y, size = 52, theme }) {
  const pad = size * 0.16
  const grid = '<path d="M7 7h4v4H7zM13 7h4v4h-4zM7 13h4v4H7zM13 13h4v4h-4z"/>'
  // One app sits between two plain tiles; a row of apps needs only the first and the Trash.
  const glyphs = [
    '<circle cx="12" cy="12" r="6.5"/>',
    ...(icons.length > 1 ? icons : ['<path d="M6 8h12M6 12h12M6 16h8"/>', icons[0], grid]),
    '|',
    '<path d="M8 8h8l-.8 10H8.8zM7 8h10M10.5 6h3"/>'
  ]
  const tiles = glyphs.map(glyph => {
    if (glyph === '|') return `<i class="rule" style="height:${size * 0.9}px;margin:0 ${pad * 0.4}px"></i>`
    // A package has no icon of its own: its place in the Dock is one more plain tile.
    if (!glyph) return `<span class="tile" style="width:${size}px;height:${size}px;border-radius:${size * 0.23}px"><svg viewBox="0 0 24 24"><path d="M6.5 7h11v8h-6l-3 2.5V15h-2z"/></svg></span>`
    if (glyph.endsWith('.png'))
      return `<span class="app" style="width:${size}px;height:${size}px"><img src="${url(join(root, 'src/assets/icons', glyph))}"></span>`
    return `<span class="tile" style="width:${size}px;height:${size}px;border-radius:${size * 0.23}px"><svg viewBox="0 0 24 24">${glyph}</svg></span>`
  })
  return `<div class="dock ${theme}" style="left:${x}px;top:${y}px;gap:${pad}px;padding:${pad}px;border-radius:${size * 0.42}px">${tiles.join('')}</div>`
}

/**
 * A close-up: the capture laid on a plane `scale` CSS px to the capture px, with the point
 * `focus` (fractions of the capture) at `at` (fractions of the canvas), tilted in perspective
 * around that point. What lies away from it goes soft, in two steps, like a shallow depth of field.
 */
function tilt({ src, size, scale, focus, at, rotate, radius = 36, sharp = 260, canvas: [w, h] }) {
  const [pw, ph] = [size[0] * scale, size[1] * scale]
  const [fx, fy] = [focus[0] * pw, focus[1] * ph]
  const soft = (blur, from, to) =>
    `<img src="${src}" style="filter:blur(${blur}px);-webkit-mask-image:radial-gradient(circle at ${fx}px ${fy}px, transparent ${from}px, #000 ${to}px)">`
  return `
    <div class="tilt" style="perspective:1500px;perspective-origin:${at[0] * w}px ${at[1] * h}px">
      <div class="plane" style="left:${at[0] * w - fx}px;top:${at[1] * h - fy}px;width:${pw}px;height:${ph}px;border-radius:${radius * scale}px;transform-origin:${fx}px ${fy}px;transform:rotateX(${rotate[0]}deg) rotateY(${rotate[1]}deg) rotateZ(${rotate[2]}deg)">
        <img src="${src}">${soft(2.5, sharp, sharp * 2)}${soft(9, sharp * 2, sharp * 4)}
      </div>
    </div>`
}

/**
 * A wallpaper: the grid of colours stretched smooth over the canvas, then blurred, with grain.
 * `region` [from, to] is the part of its width the canvas shows, so two pictures can share one
 * desktop.
 */
function wallpaper({ theme, region = [0, 1], rect }) {
  const grid = WALLPAPER[theme]
  // `rect` [x, y, w, h, scale] draws the wallpaper of a smaller canvas inside this one, so a
  // capture taken on this stage can be laid back on that canvas with no seam.
  const place = rect
    ? ` style="inset:auto;left:${rect[0] - 80 / rect[4]}px;top:${rect[1] - 80 / rect[4]}px;width:${rect[2] + 160 / rect[4]}px;height:${rect[3] + 160 / rect[4]}px;filter:blur(${40 / rect[4]}px)"`
    : ''
  return `
    <canvas class="wall"${place} data-grid='${JSON.stringify(grid)}' data-region='${JSON.stringify(region)}'></canvas>
    <svg class="grain"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .9 0"/></filter><rect width="100%" height="100%" filter="url(#grain)"/></svg>
    <script>
      const wall = document.querySelector('.wall')
      const grid = JSON.parse(wall.dataset.grid), [from, to] = JSON.parse(wall.dataset.region)
      const small = document.createElement('canvas')
      small.width = grid[0].length; small.height = grid.length
      const ink = small.getContext('2d')
      grid.forEach((row, y) => row.forEach((color, x) => { ink.fillStyle = color; ink.fillRect(x, y, 1, 1) }))
      wall.width = wall.clientWidth; wall.height = wall.clientHeight
      const paint = wall.getContext('2d')
      paint.imageSmoothingQuality = 'high'
      // Colours sit at the middle of their cells: half a cell is cut off each side of the grid.
      const cells = small.width - 1
      paint.drawImage(small, 0.5 + from * cells, 0.5, (to - from) * cells, small.height - 1, 0, 0, wall.width, wall.height)
    </script>`
}

/** The site's link preview: two lines set like the home page's opening, and the address. */
function words({ ink, muted, mark }) {
  return `<div class="words"><p>${ink} <span>${muted}</span></p><small>${mark}</small></div>`
}

function page(shot) {
  const [w, h] = CANVAS[shot.canvas]
  const body = shot.layers.map(layer => {
    if (layer.type === 'words') return words(layer)
    if (layer.type === 'dock') return dock({ ...layer, theme: shot.wall?.theme })
    const src = capture(shot, layer)
    if (layer.type === 'window') return window({ ...layer, src })
    // A whole-screen capture laid on the canvas, its top edge faded into the wallpaper.
    if (layer.type === 'screen')
      return `<img class="screenshot" src="${src}" style="left:${layer.x}px;top:${layer.y}px;width:${layer.width}px;-webkit-mask-image:linear-gradient(transparent ${-layer.y}px, #000 ${-layer.y + layer.fade}px)">`
    if (layer.type === 'iphone') return iphone({ ...layer, src })
    if (layer.type === 'tilt') return tilt({ ...layer, src, canvas: [w, h] })
    throw new Error(`Unknown layer ${layer.type}`)
  })
  // A shot with no ground is cut out: the page it lands on shows through.
  const ground = shot.wall ? '#000' : shot.ground === 'none' ? 'transparent' : '#0e0e0e'
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    * { margin: 0; box-sizing: border-box }
    html, body { overflow: hidden; background: ${shot.ground === 'none' ? 'transparent' : '#000'} }
    .stage { position: relative; overflow: hidden; width: ${w}px; height: ${h}px; background: ${ground} }
    .wall { position: absolute; inset: -80px; width: calc(100% + 160px); height: calc(100% + 160px); filter: blur(40px) }
    .grain { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .16; mix-blend-mode: overlay }
    .words { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: space-between;
      padding: 72px 80px; color: #f0f0f0; font-family: system-ui, -apple-system, sans-serif }
    .words p { max-width: 900px; font-size: 84px; font-weight: 500; line-height: 1.04; letter-spacing: -.04em }
    .words span { color: #8a8a8a }
    .words small { font-size: 28px; font-weight: 500; letter-spacing: -.02em }
    .window { position: absolute; overflow: hidden;
      box-shadow: 0 0 0 1px rgb(255 255 255 / .14), 0 1px 3px rgb(0 0 0 / .2), 0 24px 60px -12px rgb(0 0 0 / .32), 0 60px 120px -30px rgb(0 0 0 / .28) }
    .window img { display: block; width: 100%; height: 100% }
    .window .patch { position: absolute }
    .screenshot { position: absolute }
    .device { position: absolute; filter: drop-shadow(0 30px 50px rgb(0 0 0 / .3)) }
    .device .screen { position: absolute; background: #000 top / 100% auto no-repeat }
    .device .frame { position: absolute; inset: 0; width: 100%; height: 100% }
    .dock { position: absolute; display: flex; align-items: center; transform: translate(-50%, -100%);
      background: rgb(255 255 255 / .3); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .35), 0 10px 30px rgb(0 0 0 / .12) }
    .dock.dark { background: rgb(255 255 255 / .14); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .18), 0 10px 30px rgb(0 0 0 / .25) }
    .dock .tile { display: grid; place-items: center; background: linear-gradient(#fdfdfe, #e3e4ea); box-shadow: 0 1px 2px rgb(0 0 0 / .18) }
    .dock.dark .tile { background: linear-gradient(#5a5d6b, #3a3c48) }
    .dock svg { width: 62%; height: 62%; fill: none; stroke: #8b8e9b; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round }
    .dock.dark svg { stroke: #c3c6d2 }
    .dock .app { position: relative; display: block }
    .dock .app img { display: block; width: 100%; height: 100% }
    .dock .app::after { content: ''; position: absolute; left: 50%; bottom: -9%; width: 7%; height: 7%; margin-left: -3.5%; border-radius: 50%; background: rgb(0 0 0 / .55) }
    .dock.dark .app::after { background: rgb(255 255 255 / .7) }
    .dock .rule { width: 1px; background: rgb(0 0 0 / .18) }
    .dock.dark .rule { background: rgb(255 255 255 / .25) }
    .tilt { position: absolute; inset: 0 }
    .tilt .plane { position: absolute; overflow: hidden;
      box-shadow: 0 0 0 1px rgb(128 128 128 / .28), 0 40px 90px -20px rgb(0 0 0 / .35) }
    .tilt img { position: absolute; inset: 0; display: block; width: 100%; height: 100% }
  </style></head><body><div class="stage">${shot.wall ? wallpaper(shot.wall) : ''}${body.join('')}</div></body></html>`
}

function render(shot, work) {
  const [w, h] = CANVAS[shot.canvas]
  // Link previews are served at their canvas size; the page pictures at 2x.
  const scale = shot.canvas === 'social' ? 1 : 2
  const html = join(work, `${shot.name.replaceAll('/', '-')}.html`)
  const png = html.replace(/\.html$/, '.png')
  writeFileSync(html, page(shot))
  try {
    execFileSync(CHROME, [
      '--headless=new', '--hide-scrollbars', '--disable-gpu', '--allow-file-access-from-files',
      `--window-size=${w},${h}`, `--force-device-scale-factor=${scale}`, '--virtual-time-budget=4000',
      ...(shot.ground === 'none' ? ['--default-background-color=00000000'] : []),
      `--screenshot=${png}`, url(html)
    ], { stdio: 'ignore' })
  } catch (error) {
    // Headless Chrome sometimes fails on its way out, after the screenshot is written.
    if (!existsSync(png) || statSync(png).size === 0) throw error
  }
  const cut = shot.ground === 'none'
  const out = join(OUT, `${shot.name}.${cut ? 'png' : 'jpg'}`)
  mkdirSync(dirname(out), { recursive: true })
  if (cut) copyFileSync(png, out)
  else execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '88', png, '--out', out], { stdio: 'ignore' })
  return out
}

const filter = process.argv[2]
const work = mkdtempSync(join(tmpdir(), 'shots-'))
try {
  // A shot for another site renders only when named, and never into this site's assets.
  const wanted = SHOTS.filter(s => (filter ? s.name.startsWith(filter) : !s.elsewhere))
  if (wanted.some(s => s.elsewhere) && !process.env.SHOTS_OUT) throw new Error('These pictures belong to another site: name its folder in SHOTS_OUT')
  for (const shot of wanted) {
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
