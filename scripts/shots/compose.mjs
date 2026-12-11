#!/usr/bin/env node
// Composes the product images in src/assets/apps/<app>/ from the screenshot library in
// scripts/shots/library/<app>/<macos|ios>/ (the PNGs are gitignored; SHOTS_LIBRARY names another
// folder that holds them), on Screencap's own gradient wallpapers in scripts/shots/backgrounds/,
// with the iPhone and MacBook frames in scripts/shots/devices/. A shot marked `raw` still reads
// an older capture from scripts/shots/raw/<app>/ (gitignored).
// Each shot is an HTML page rendered by headless Chrome at 2x, then saved as JPEG.
//
//   node scripts/shots/compose.mjs              # every shot
//   node scripts/shots/compose.mjs filmatte     # one app (or a shot name prefix: filmatte/hero)

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { CANVAS, SHOTS } from './shots.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '../..')
const LIBRARY = process.env.SHOTS_LIBRARY ? resolve(process.env.SHOTS_LIBRARY) : join(here, 'library')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

/** iPhone frame geometry in frame-image pixels, from Screencap's MockupCatalog.swift. */
const IPHONE = {
  file: 'iphone-17-pro-{color}.png',
  size: [1508, 3278],
  content: [95, 280, 1319, 2718],
  screen: [152, 329, 1204, 2621],
  radius: 183
}

/** MacBook Pro frame geometry in frame-image pixels, from Screencap's MockupCatalog.swift. */
const MACBOOK = {
  file: 'macbook-pro-16-silver.png',
  size: [4893, 3164],
  content: [455, 475, 3984, 2433],
  screen: [817, 530, 3260, 2105],
  radius: 29
}

const url = path => pathToFileURL(path).href
function file(...parts) {
  const path = join(here, ...parts)
  if (!existsSync(path)) throw new Error(`Missing ${parts.join('/')}`)
  return url(path)
}
function capture(shot, src) {
  if (shot.raw) return file('raw', shot.app, src)
  const path = join(LIBRARY, shot.app, src)
  if (!existsSync(path)) throw new Error(`Missing library/${shot.app}/${src}`)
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

/** A close-up: part of a window, cut to a rounded card. */
function detail({ src, box: [x, y, w, h], radius = 22, position = 'center' }) {
  return `<div class="detail" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${radius}px;background:#000 url('${src}') ${position} / cover"></div>`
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
 * A whole MacBook with its body `width` CSS px wide and its top-left at x, y. The capture is a
 * whole desktop with the app's window on it: it fills the screen from the top.
 */
function macbook({ src, x, y, width }) {
  const d = MACBOOK
  const s = width / d.content[2]
  const [sx, sy, sw, sh] = d.screen
  return `
    <div class="device" style="left:${x - d.content[0] * s}px;top:${y - d.content[1] * s}px;width:${d.size[0] * s}px;height:${d.size[1] * s}px">
      <div class="display" style="left:${sx * s}px;top:${sy * s}px;width:${sw * s}px;height:${sh * s}px;border-radius:${d.radius * s}px;background-image:url('${src}')"></div>
      <img class="frame" src="${file('devices', d.file)}">
    </div>`
}

/** The site's link preview: two lines set like the home page's opening, and the address. */
function words({ ink, muted, mark }) {
  return `<div class="words"><p>${ink} <span>${muted}</span></p><small>${mark}</small></div>`
}

function page(shot) {
  const [w, h] = CANVAS[shot.canvas]
  const body = shot.layers.map(layer => {
    if (layer.type === 'words') return words(layer)
    const src = capture(shot, layer.src)
    if (layer.type === 'window') return window({ ...layer, src })
    if (layer.type === 'detail') return detail({ ...layer, src })
    if (layer.type === 'iphone') return iphone({ ...layer, src })
    if (layer.type === 'macbook') return macbook({ ...layer, src })
    throw new Error(`Unknown layer ${layer.type}`)
  })
  const [bx, by] = shot.focus ?? [50, 50]
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    * { margin: 0; box-sizing: border-box }
    html, body { overflow: hidden; background: #000 }
    .stage { position: relative; overflow: hidden; width: ${w}px; height: ${h}px;
      background: ${shot.bg ? `url('${file('backgrounds', `gradient-${shot.bg}.jpg`)}') ${bx}% ${by}% / cover` : '#0e0e0e'} }
    .words { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: space-between;
      padding: 72px 80px; color: #f0f0f0; font-family: system-ui, -apple-system, sans-serif }
    .words p { max-width: 900px; font-size: 84px; font-weight: 500; line-height: 1.04; letter-spacing: -.04em }
    .words span { color: #8a8a8a }
    .words small { font-size: 28px; font-weight: 500; letter-spacing: -.02em }
    .window, .detail { position: absolute; overflow: hidden;
      box-shadow: 0 0 0 1px rgb(255 255 255 / .14), 0 1px 3px rgb(0 0 0 / .25), 0 24px 60px -12px rgb(0 0 0 / .45), 0 60px 120px -30px rgb(0 0 0 / .35) }
    .window img { display: block; width: 100%; height: 100% }
    .window .patch { position: absolute }
    .device { position: absolute; filter: drop-shadow(0 30px 50px rgb(0 0 0 / .35)) }
    .device .screen { position: absolute; background: #000 top / 100% auto no-repeat }
    .device .display { position: absolute; background: #000 top / cover no-repeat }
    .device .frame { position: absolute; inset: 0; width: 100%; height: 100% }
  </style></head><body><div class="stage">${body.join('')}</div></body></html>`
}

function render(shot, work) {
  const [w, h] = CANVAS[shot.canvas]
  // Link previews are served at their canvas size; the page pictures at 2x.
  const scale = shot.canvas === 'social' ? 1 : 2
  const html = join(work, `${shot.name.replaceAll('/', '-')}.html`)
  const png = html.replace(/\.html$/, '.png')
  writeFileSync(html, page(shot))
  execFileSync(CHROME, [
    '--headless=new', '--hide-scrollbars', '--disable-gpu', '--allow-file-access-from-files',
    `--window-size=${w},${h}`, `--force-device-scale-factor=${scale}`, '--virtual-time-budget=4000',
    `--screenshot=${png}`, url(html)
  ], { stdio: 'ignore' })
  const out = join(root, 'src/assets/apps', `${shot.name}.jpg`)
  mkdirSync(dirname(out), { recursive: true })
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '88', png, '--out', out], { stdio: 'ignore' })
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
