// The product images: one entry per output file in src/assets/apps/<name>.jpg, each on one of
// Screencap's gradient wallpapers (scripts/shots/backgrounds/gradient-<bg>.jpg).
// Canvases match the product page tiles (rendered at 2x):
//   hero   the opening tile beside the headline      900x1000
//   wide   a section's picture beside its words      840x672
//   card   the home page tile (5:4)                  1000x800
//   social the link preview (og:image), at 1x       1200x630
// A product page has three pictures: the whole device in the hero, and two sections' pictures.
// Layers: 'macbook' (a whole MacBook with the app in full screen), 'window' (a Mac window, x, y,
// width), 'detail' (a close-up cut to a rounded card) and 'iphone' (a phone, whole or running off
// the bottom). Captures come from the screenshot library, scripts/shots/library/<app>/, named
// here from that folder ('macos/editor-main.png'); a shot marked `raw` reads scripts/shots/raw/<app>/.
// A 'words' layer is the site's own link preview: a line in ink and a line in muted, no capture.

export const CANVAS = {
  hero: [900, 1000],
  wide: [840, 672],
  card: [1000, 800],
  social: [1200, 630]
}

/** Library windows are 1440x900 points at 2x, corners cut out. */
const WINDOW = [2880, 1800]
const RADIUS = 36

const size = canvas => CANVAS[canvas]

/** A whole Mac window, centred. */
function win(name, src, bg, canvas = 'wide') {
  const [w, h] = size(canvas)
  // The link preview is wider than a window: fit the height there, the width everywhere else.
  const width = Math.round(canvas === 'social' ? (h * 0.82 * WINDOW[0]) / WINDOW[1] : w * 0.86)
  const height = (width * WINDOW[1]) / WINDOW[0]
  const x = Math.round((w - width) / 2)
  const y = Math.round((h - height) / 2 + h * 0.02)
  return { name, app: name.split('/')[0], canvas, bg, layers: [{ type: 'window', src, size: WINDOW, x, y, width, radius: RADIUS }] }
}

/**
 * The hero: a whole MacBook, centred, showing a `-desktop` capture (the window on a plain
 * desktop). The tile is taller than wide on a large screen and square on a phone, and cuts the
 * picture to fit: the canvas is the tall shape and the MacBook is narrow enough to stay whole in
 * both.
 */
function device(app, src, bg) {
  const [w, h] = size('hero')
  const width = Math.round(w * 0.82)
  const height = (width * 2433) / 3984
  return { name: `${app}/hero`, app, canvas: 'hero', bg, layers: [{ type: 'macbook', src, x: Math.round((w - width) / 2), y: Math.round((h - height) / 2), width }] }
}

/**
 * Two iPhones side by side, the second a step lower, running off the bottom, and close enough
 * that the square cut phones make of the tile keeps both.
 */
function pair(name, [left, right], bg) {
  return {
    name, app: name.split('/')[0], canvas: 'wide', bg,
    layers: [
      { type: 'iphone', src: left, x: 104, y: 84, width: 304, color: 'silver' },
      { type: 'iphone', src: right, x: 432, y: 132, width: 304 }
    ]
  }
}

export const SHOTS = [
  // The site's own link preview, in the home page's words.
  {
    name: 'site/social', app: 'site', canvas: 'social',
    layers: [{ type: 'words', ink: 'Hugo Corta.', muted: 'Product engineer and CTO at Vitruve.', mark: 'hugocxl.com' }]
  },

  // Superroutine: the Mac app with the iPhone app in front of it.
  {
    name: 'superroutine/hero', app: 'superroutine', canvas: 'hero', bg: '24',
    layers: [
      { type: 'macbook', src: 'macos/plan-week-dark-desktop.png', x: 62, y: 292, width: 660 },
      { type: 'iphone', src: 'ios/do-panel.png', x: 650, y: 366, width: 180 }
    ]
  },
  {
    name: 'superroutine/card', app: 'superroutine', canvas: 'card', bg: '24',
    layers: [
      { type: 'iphone', src: 'ios/review-panel.png', x: 180, y: 130, width: 300, color: 'silver' },
      { type: 'iphone', src: 'ios/do-panel.png', x: 520, y: 80, width: 300 }
    ]
  },
  {
    name: 'superroutine/social', app: 'superroutine', canvas: 'social', bg: '24',
    layers: [
      { type: 'iphone', src: 'ios/review-panel.png', x: 110, y: 110, width: 300, color: 'silver' },
      { type: 'iphone', src: 'ios/do-panel.png', x: 450, y: 60, width: 300 },
      { type: 'iphone', src: 'ios/plan-panel.png', x: 790, y: 110, width: 300, color: 'silver' }
    ]
  },
  win('superroutine/day', 'macos/plan-day.png', '13'),
  pair('superroutine/home', ['ios/do-panel.png', 'ios/widgets.png'], '12'),

  // Filmatte
  device('filmatte', 'macos/editor-main-desktop.png', '17'),
  win('filmatte/card', 'macos/editor-main.png', '17', 'card'),
  win('filmatte/social', 'macos/editor-main.png', '17', 'social'),
  // The library has the agent panel only before a provider is added: this one keeps the older
  // capture of the agent at work, until the library has one.
  {
    name: 'filmatte/workspace', app: 'filmatte', canvas: 'wide', bg: '16', raw: true,
    layers: [{ type: 'window', src: 'agent.png', size: [1763, 1137], x: 59, y: 117, width: 722, notch: [782, 0, 200, 32] }]
  },
  win('filmatte/export', 'macos/sheet-export.png', '24'),

  // MacBox
  device('macbox', 'macos/home-desktop.png', '15'),
  win('macbox/card', 'macos/home.png', '15', 'card'),
  win('macbox/social', 'macos/home.png', '15', 'social'),
  win('macbox/game', 'macos/game-rdr2.png', '03'),
  {
    name: 'macbox/stream', app: 'macbox', canvas: 'wide', bg: '09',
    layers: [
      { type: 'window', src: 'macos/game-eldenring.png', size: WINDOW, x: 42, y: 110, width: 600, radius: RADIUS },
      { type: 'window', src: 'macos/settings-streaming.png', size: [1280, 1216], x: 440, y: 230, width: 360, radius: RADIUS }
    ]
  },

  // Screencap
  device('screencap', 'macos/editor-main-desktop.png', '07'),
  win('screencap/card', 'macos/editor-main.png', '07', 'card'),
  win('screencap/social', 'macos/editor-main.png', '07', 'social'),
  win('screencap/editor', 'macos/editor-mockup-macbook.png', '21'),
  win('screencap/export', 'macos/sheet-export.png', '25')
]
