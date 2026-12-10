// The product images: one entry per output file in src/assets/apps/<name>.jpg, each on one of
// Screencap's gradient wallpapers (scripts/shots/backgrounds/gradient-<bg>.jpg).
// Canvases match the product page tiles (rendered at 2x):
//   hero   the opening tile beside the headline      960x835
//   wide   a section's picture beside its words      840x672
//   top    a picture above words in a half tile      720x480
//   square a picture alone in a half tile            720x720
//   card   the home page tile (5:4)                  1000x800
//   social the link preview (og:image), at 1x       1200x630
// Layers: 'window' (a Mac window, x, y, width), 'detail' (a close-up cut to a rounded card) and
// 'iphone' (a phone that runs off the bottom). Raw captures live in scripts/shots/raw/<app>/.
// A 'words' layer is the site's own link preview: a line in ink and a line in muted, no capture.

export const CANVAS = {
  hero: [960, 835],
  wide: [840, 672],
  top: [720, 480],
  square: [720, 720],
  card: [1000, 800],
  social: [1200, 630]
}

/** Whole Mac windows, cut from a MacBook screen: 1763x1137, with the notch over the title bar. */
const MAC = [1763, 1137]
const NOTCH = [782, 0, 200, 32]
/** MacBox centres a toolbar control under the notch; cover what peeks out below it too. */
const MACBOX_NOTCH = [780, 0, 206, 46]
/** The top of a window at full width, cut off at the bottom. */
const TOP = [2480, 1200]
/** Close-ups at 1:1: centre cuts, and corners with the window's real top and right or left edges. */
const CENTER = [1440, 1152]
const CORNER = [1280, 912]

const size = canvas => CANVAS[canvas]

/** A whole Mac window, centred (or bleeding off the right in the hero). */
function mac(name, src, bg, canvas = 'wide') {
  const notch = name.startsWith('macbox/') ? MACBOX_NOTCH : NOTCH
  const [w, h] = size(canvas)
  // The link preview is wider than a window: fit the height there, the width everywhere else.
  const width = Math.round(canvas === 'social' ? (h * 0.82 * MAC[0]) / MAC[1] : w * (canvas === 'hero' ? 0.9 : 0.86))
  const height = (width * MAC[1]) / MAC[0]
  const x = canvas === 'hero' ? Math.round(w * 0.115) : Math.round((w - width) / 2)
  const y = Math.round((h - height) / 2 + h * 0.02)
  return { name, app: name.split('/')[0], canvas, bg, layers: [{ type: 'window', src, size: MAC, x, y, width, notch }] }
}

/** The top of a window rising from the bottom edge. */
function rising(name, src, bg, canvas = 'wide') {
  const [w, h] = size(canvas)
  const width = Math.round(w * 0.92)
  const y = Math.round(h - (width * TOP[1]) / TOP[0] + 4)
  return { name, app: name.split('/')[0], canvas, bg, layers: [{ type: 'window', src, size: TOP, x: Math.round((w - width) / 2), y, width, radius: 32 }] }
}

/** A close-up cut to a rounded card. */
function closeUp(name, src, bg, canvas) {
  const [w, h] = size(canvas)
  return { name, app: name.split('/')[0], canvas, bg, layers: [{ type: 'detail', src, box: [w * 0.07, h * 0.1, w * 0.86, h * 0.8] }] }
}

/**
 * A window corner: `side` is the real edge kept on the canvas ('right' or 'left'); the piece
 * bleeds off the other side and the bottom. `cutTop` pieces also bleed off the top.
 */
function corner(name, src, bg, canvas, side, piece = CORNER, cutTop = false) {
  const [w, h] = size(canvas)
  const y = cutTop ? -Math.round(h * 0.1) : Math.round(h * 0.12)
  const width = Math.round(Math.max(w, ((h - y + 24) * piece[0]) / piece[1]))
  const x = side === 'right' ? Math.round(w * 0.93) - width : Math.round(w * 0.07)
  return { name, app: name.split('/')[0], canvas, bg, layers: [{ type: 'window', src, size: piece, x, y, width, radius: 32 }] }
}

/** How far down the screen each iPhone capture reaches, in screen widths. */
const REACH = { tall: 1233 / 767, short: 900 / 986 }
const TALL = new Set(['home-dark.png', 'insights-dark.png'])

/** An iPhone `width` CSS px wide at x, placed as high as its capture allows (or `lift` lower). */
function phone(src, canvas, x, width, color = 'deep-blue', lift = 0) {
  const [, h] = size(canvas)
  const screen = (width * 1204) / 1319
  const reach = (TALL.has(src) ? REACH.tall : REACH.short) * screen
  const screenTop = Math.max(h - reach + 8, h * 0.12) + lift
  return { type: 'iphone', src, x, y: screenTop - (width * 49) / 1319, width, color }
}

const single = (name, src, bg, canvas, color) => {
  const [w] = size(canvas)
  const width = Math.round(w * (canvas === 'top' ? 0.6 : 0.75))
  return { name, app: 'superroutine', canvas, bg, layers: [phone(src, canvas, Math.round((w - width) / 2), width, color)] }
}

export const SHOTS = [
  // The site's own link preview, in the home page's words.
  {
    name: 'site/social', app: 'site', canvas: 'social',
    layers: [{ type: 'words', ink: 'Hugo Corta.', muted: 'Product engineer and CTO at Vitruve.', mark: 'hugocxl.com' }]
  },

  // Superroutine
  {
    name: 'superroutine/hero', app: 'superroutine', canvas: 'hero', bg: '24',
    layers: [phone('insights-dark.png', 'hero', 150, 340, 'silver', 70), phone('home-dark.png', 'hero', 450, 380)]
  },
  {
    name: 'superroutine/card', app: 'superroutine', canvas: 'card', bg: '24',
    layers: [phone('insights-dark.png', 'card', 180, 330, 'silver', 60), phone('home-dark.png', 'card', 480, 360)]
  },
  {
    name: 'superroutine/social', app: 'superroutine', canvas: 'social', bg: '24',
    layers: [
      phone('insights-dark.png', 'social', 110, 300, 'silver', 40),
      phone('home-dark.png', 'social', 450, 300),
      phone('calendar-month-dark.png', 'social', 790, 300, 'silver', 40)
    ]
  },
  single('superroutine/habits-week', 'home-habits-dark.png', '19', 'top'),
  single('superroutine/weight', 'goal-weight-dark.png', '12', 'square', 'silver'),
  single('superroutine/day', 'calendar-day-dark.png', '24', 'top'),
  single('superroutine/list', 'today-list-dark.png', '13', 'square', 'silver'),
  single('superroutine/habit', 'habit-detail-dark.png', '12', 'top', 'silver'),
  single('superroutine/mood', 'home-mood-dark.png', '19', 'square'),
  {
    name: 'superroutine/streaks', app: 'superroutine', canvas: 'wide', bg: '13',
    layers: [
      phone('calendar-month-dark.png', 'wide', 50, 300, 'silver'),
      phone('goal-dark.png', 'wide', 490, 300, 'silver'),
      phone('insights-dark.png', 'wide', 240, 360)
    ]
  },
  single('superroutine/month', 'calendar-month-dark.png', '24', 'top'),
  single('superroutine/goal', 'goal-dark.png', '13', 'square'),

  // Filmatte
  mac('filmatte/hero', 'hero.png', '17', 'hero'),
  mac('filmatte/card', 'hero.png', '17', 'card'),
  mac('filmatte/social', 'hero.png', '17', 'social'),
  closeUp('filmatte/motion-detail', 'motion-patch.png', '16', 'top'),
  closeUp('filmatte/vertical-detail', 'vertical-patch.png', '24', 'square'),
  corner('filmatte/agent-panel', 'agent-patch.png', '16', 'top', 'right'),
  closeUp('filmatte/agent-viewer', 'viewer-patch.png', '16', 'square'),
  rising('filmatte/timeline', 'timeline-top.png', '17'),
  closeUp('filmatte/captions-detail', 'captions-patch.png', '24', 'top'),
  corner('filmatte/looks-detail', 'looks-patch.png', '16', 'square', 'right'),
  mac('filmatte/workspace', 'agent.png', '16'),
  mac('filmatte/export', 'export.png', '24'),

  // MacBox
  mac('macbox/hero', 'hero.png', '15', 'hero'),
  mac('macbox/card', 'hero.png', '15', 'card'),
  mac('macbox/social', 'hero.png', '15', 'social'),
  corner('macbox/download', 'download-patch.png', '03', 'top', 'left', [1440, 1280], true),
  corner('macbox/library-detail', 'library-patch.png', '09', 'square', 'left'),
  rising('macbox/game', 'game-top.png', '03'),
  mac('macbox/library', 'library.png', '15'),
  corner('macbox/mac-native', 'cyberpunk-patch.png', '09', 'top', 'left', [1280, 1152], true),
  closeUp('macbox/mac-badge', 'badge-patch.png', '03', 'square'),
  {
    name: 'macbox/stream', app: 'macbox', canvas: 'wide', bg: '09',
    layers: [
      { type: 'window', src: 'hero.png', size: MAC, x: 42, y: 110, width: 600, notch: MACBOX_NOTCH },
      { type: 'window', src: 'stream.png', size: [1280, 1216], x: 440, y: 230, width: 360, radius: 32 }
    ]
  },

  // Screencap
  mac('screencap/hero', 'hero.png', '07', 'hero'),
  mac('screencap/card', 'hero.png', '07', 'card'),
  mac('screencap/social', 'hero.png', '07', 'social'),
  closeUp('screencap/zoom-detail', 'zoom-patch.png', '25', 'top'),
  corner('screencap/motion-detail', 'cursor-patch.png', '07', 'square', 'left'),
  rising('screencap/editor', 'backgrounds-top.png', '21'),
  corner('screencap/backgrounds-detail', 'backgrounds-patch.png', '25', 'top', 'left'),
  corner('screencap/mockup-detail', 'mockup-patch.png', '07', 'square', 'right'),
  {
    name: 'screencap/projects', app: 'screencap', canvas: 'wide', bg: '21',
    layers: [
      { type: 'window', src: 'hero.png', size: MAC, x: 42, y: 100, width: 600, notch: NOTCH },
      { type: 'window', src: 'welcome.png', size: [1600, 1054], x: 380, y: 250, width: 420, radius: 32 }
    ]
  },
  mac('screencap/export', 'export.png', '25')
]
