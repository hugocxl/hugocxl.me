// The product images: one entry per output file in src/assets/apps/<name>.jpg (or .png for a
// picture with no ground). Canvases, rendered at 2x:
//   screen  the hero's desktop beside the headline            1300x1000
//   square  the same, for a narrower tile, and the iPhone's   1000x1000
//   wide    a section's picture beside its words               840x672
//   banner  a hero across the page, under the headline        1500x1000
//   card    the home page tile (5:4)                          1000x800
//   strip   a picture under the words of a half tile (3:2)     900x600
//   social  the link preview (og:image), at 1x                1200x630
// A product page has three pictures. The hero is the screen itself: the app's window on the
// wallpaper, running off the right edge, with a Dock; an app with an iPhone version gets a second
// tile that carries the same wallpaper on with the phone. One section has a close-up, tilted, on
// no ground, and another a window or phones on the wallpaper.
// The hero's tile is cut to fit by the page, always from the sides: a canvas is wider than its
// tile ever is, with the Dock in the middle and the window's left edge inside the narrowest cut.
// Pictures on a wallpaper come in pairs, `-light` and `-dark`, and the page shows the one that
// matches its theme.
// Layers: 'window' (a Mac window, x, y, width), 'iphone', 'dock', 'tilt' (a close-up in
// perspective) and 'screen' (a whole-screen capture). Captures come from the screenshot library, scripts/shots/library/<app>/, named
// here from that folder ('macos/editor-main.png'); a shot marked `raw` reads scripts/shots/raw/<app>/.
// A layer of a picture with more than one app names its own (`app: 'filmatte'`).
// A 'words' layer is the site's own link preview: a line in ink and a line in muted, no capture.

export const CANVAS = {
  screen: [1300, 1000],
  square: [1000, 1000],
  wide: [840, 672],
  banner: [1500, 1000],
  card: [1000, 800],
  strip: [900, 600],
  social: [1200, 630],
  // A whole desktop at the Mac mini's screen size: the stage Snapshot's captures are taken on.
  desk: [2560, 1440]
}

/**
 * The two wallpapers, as grids of colours the composer stretches into a soft mesh: periwinkle to
 * lavender, pink and coral in light; cobalt to indigo and plum in dark.
 */
export const WALLPAPER = {
  light: [
    ['#859cfb', '#92a3f9', '#9ca7f9', '#a1a7f8', '#b4b3f9', '#c4b9f8', '#d1b6f8', '#ddb4f9'],
    ['#94a1fb', '#9ba5f9', '#9fa7f9', '#a5aafa', '#afb0f9', '#bfb4f5', '#d9b9f0', '#f2c0ef'],
    ['#a7a8fa', '#a8a7f7', '#a5a8f8', '#a7abf9', '#aeadf5', '#bdade8', '#dcaccc', '#f8afb9'],
    ['#bca7f7', '#bda5f0', '#b6a6ec', '#b1a8ec', '#b6a6e1', '#c79ec3', '#e19192', '#f8896b'],
    ['#cfa0ee', '#d89fdf', '#d79ecc', '#c7a0ce', '#ca98b8', '#e38683', '#f17966', '#f97455']
  ],
  dark: [
    ['#5880df', '#537bd4', '#476bc8', '#3854b5', '#334aa9', '#30459c', '#2c3d8b', '#2d397f'],
    ['#486dca', '#4568c4', '#4263c1', '#3b58b8', '#374fae', '#374aa1', '#444991', '#534a86'],
    ['#3550b1', '#3652ae', '#3d5ab7', '#3c58b6', '#3952af', '#3d4ca2', '#4f4889', '#634878'],
    ['#253a91', '#2c4092', '#394da1', '#3c51aa', '#3d4ea6', '#424794', '#4e3d77', '#583662'],
    ['#1b2d77', '#293071', '#3b3a78', '#3f4691', '#434590', '#4d3a77', '#503369', '#523060']
  ]
}

/** Library windows are 1440x900 points at 2x, corners cut out. */
const WINDOW = [2880, 1800]
const RADIUS = 36
const THEMES = ['light', 'dark']

const size = canvas => CANVAS[canvas]
const app = name => name.split('/')[0]
/** A picture on the wallpaper, once per theme. `make` gets the theme and returns the rest. */
const themed = (name, make) => THEMES.map(theme => ({ ...make(theme), name: `${name}-${theme}`, app: app(name) }))

/**
 * The hero: the screen. The window is two thirds of the height, starts `left` px in and runs off
 * the right edge; the Dock sits in the middle of the bottom edge. `src` is one capture, or one
 * per theme for an app with a light and a dark look. `region` is the part of the wallpaper shown.
 */
function screen(name, src, { canvas = 'screen', left = 285, region = [0, 1] } = {}) {
  const [w, h] = size(canvas)
  const height = Math.round(h * 0.66)
  return themed(name, theme => ({
    canvas, wall: { theme, region },
    layers: [
      { type: 'window', src: src[theme] ?? src, size: WINDOW, x: left, y: Math.round(h * 0.145), width: Math.round((height * WINDOW[0]) / WINDOW[1]), radius: RADIUS },
      { type: 'dock', icon: `${app(name)}.png`, x: w / 2, y: h - 16 }
    ]
  }))
}

/** A whole Mac window, centred on the wallpaper. */
function win(name, src, canvas = 'wide', theme = 'light') {
  const [w, h] = size(canvas)
  // The link preview is wider than a window: fit the height there, the width everywhere else.
  const width = Math.round(canvas === 'social' ? (h * 0.82 * WINDOW[0]) / WINDOW[1] : w * 0.86)
  const height = (width * WINDOW[1]) / WINDOW[0]
  return {
    name, app: app(name), canvas, wall: { theme },
    layers: [{ type: 'window', src, size: WINDOW, x: Math.round((w - width) / 2), y: Math.round((h - height) / 2 + h * 0.02), width, radius: RADIUS }]
  }
}

/**
 * A close-up on no ground: `focus` is the point of the capture to look at (fractions), sharp,
 * a little left of the middle of the picture; the rest of the window tilts away and goes soft.
 */
function closeUp(name, src, focus, more = {}) {
  return {
    name, app: app(name), canvas: 'wide', ground: 'none',
    layers: [{ type: 'tilt', src, size: WINDOW, scale: 0.62, focus, at: [0.44, 0.5], rotate: [30, -10, -16], ...more }]
  }
}

/** The studio's apps, as the Dock shows them: icon files in src/assets/icons/. */
const STUDIO = ['superroutine.png', 'filmatte.png', 'screencap.png', 'macbox.png', 'tab.png', 'snapshot.png']

export const SHOTS = [
  // The site's own link preview, in the home page's words.
  {
    name: 'site/social', app: 'site', canvas: 'social',
    layers: [{ type: 'words', ink: 'Hugo Corta.', muted: 'Product engineer and CTO at Vitruve.', mark: 'hugocxl.com' }]
  },

  // The home page and the studio show the studio's apps together: two windows on one desktop,
  // with every app in the Dock. Their left edges sit inside the narrowest cut of the hero's tile.
  ...themed('site/desk', theme => ({
    canvas: 'screen', wall: { theme },
    layers: [
      { type: 'window', app: 'filmatte', src: 'macos/editor-main.png', size: WINDOW, x: 372, y: 118, width: 1040, radius: RADIUS },
      { type: 'window', app: 'superroutine', src: `macos/plan-week${theme === 'dark' ? '-dark' : ''}.png`, size: WINDOW, x: 262, y: 420, width: 720, radius: RADIUS },
      { type: 'dock', icons: STUDIO, x: 650, y: 984 }
    ]
  })),
  ...themed('studio/hero', theme => ({
    canvas: 'square', wall: { theme, region: [0, 0.75] },
    layers: [
      { type: 'window', app: 'screencap', src: 'macos/editor-mockup-macbook.png', size: WINDOW, x: 318, y: 124, width: 1040, radius: RADIUS },
      { type: 'window', app: 'tab', src: `macos/workspace-storefront${theme === 'dark' ? '-dark' : ''}.png`, size: WINDOW, x: 226, y: 448, width: 620, radius: RADIUS },
      { type: 'dock', icons: STUDIO, x: 500, y: 984, size: 46 }
    ]
  })),
  ...themed('studio/phone', theme => ({
    canvas: 'square', wall: { theme, region: [0.7, 1] },
    layers: [{ type: 'iphone', app: 'superroutine', src: 'ios/review-panel.png', x: 369, y: 236, width: 262, color: theme === 'light' ? 'silver' : 'deep-blue' }]
  })),
  // One picture per app beside its words on the studio page: wallpaper and close-up in turn.
  ...themed('studio/superroutine', theme => ({
    canvas: 'wide', wall: { theme },
    layers: [
      { type: 'iphone', app: 'superroutine', src: 'ios/plan-panel.png', x: 104, y: 84, width: 304, color: 'silver' },
      { type: 'iphone', app: 'superroutine', src: 'ios/review-panel.png', x: 432, y: 132, width: 304 }
    ]
  })),
  { ...closeUp('studio/filmatte', 'macos/editor-main.png', [0.3, 0.74]), app: 'filmatte' },
  ...['screencap', 'macbox'].flatMap(name =>
    themed(`studio/${name}`, theme => ({
      canvas: 'strip', wall: { theme },
      // The window runs off the right and bottom edges of its tile.
      layers: [{ type: 'window', app: name, src: name === 'macbox' ? 'macos/library-all.png' : 'macos/editor-zoomed.png', size: WINDOW, x: 84, y: 76, width: 1000, radius: RADIUS }]
    }))
  ),
  ...themed('studio/tab', theme => ({
    canvas: 'wide', wall: { theme },
    layers: [
      { type: 'window', app: 'tab', src: `macos/workspace-storefront${theme === 'dark' ? '-dark' : ''}.png`, size: WINDOW, x: 44, y: 92, width: 700, radius: RADIUS },
      { type: 'iphone', app: 'tab', src: 'ios/tabs-list.png', x: 556, y: 250, width: 236, color: theme === 'light' ? 'silver' : 'deep-blue' }
    ]
  })),

  // Superroutine: the Mac app on the desktop, and the iPhone app on the tile beside it.
  ...screen('superroutine/hero', { light: 'macos/plan-week.png', dark: 'macos/plan-week-dark.png' }, { canvas: 'square', left: 245, region: [0, 0.75] }),
  ...themed('superroutine/phone', theme => ({
    canvas: 'square', wall: { theme, region: [0.7, 1] },
    layers: [{ type: 'iphone', src: 'ios/do-panel.png', x: 369, y: 236, width: 262, color: theme === 'light' ? 'silver' : 'deep-blue' }]
  })),
  { ...closeUp('superroutine/day-light', 'macos/plan-day.png', [0.1, 0.24]) },
  { ...closeUp('superroutine/day-dark', 'macos/plan-day-dark.png', [0.1, 0.24]) },
  ...themed('superroutine/home', theme => ({
    canvas: 'wide', wall: { theme },
    layers: [
      { type: 'iphone', src: 'ios/do-panel.png', x: 104, y: 84, width: 304, color: 'silver' },
      { type: 'iphone', src: 'ios/widgets.png', x: 432, y: 132, width: 304 }
    ]
  })),
  {
    name: 'superroutine/card', app: 'superroutine', canvas: 'card', wall: { theme: 'light' },
    layers: [
      { type: 'iphone', src: 'ios/review-panel.png', x: 180, y: 130, width: 300, color: 'silver' },
      { type: 'iphone', src: 'ios/do-panel.png', x: 520, y: 80, width: 300 }
    ]
  },
  {
    name: 'superroutine/social', app: 'superroutine', canvas: 'social', wall: { theme: 'light' },
    layers: [
      { type: 'iphone', src: 'ios/review-panel.png', x: 110, y: 110, width: 300, color: 'silver' },
      { type: 'iphone', src: 'ios/do-panel.png', x: 450, y: 60, width: 300 },
      { type: 'iphone', src: 'ios/plan-panel.png', x: 790, y: 110, width: 300, color: 'silver' }
    ]
  },

  // Filmatte
  ...screen('filmatte/hero', 'macos/editor-main.png'),
  win('filmatte/card', 'macos/editor-main.png', 'card'),
  win('filmatte/social', 'macos/editor-main.png', 'social'),
  // The library has the agent panel only before a provider is added: this one keeps the older
  // capture of the agent at work, until the library has one.
  { ...closeUp('filmatte/workspace', 'agent.png', [0.86, 0.3], { size: [3456, 2234], scale: 0.52, radius: 44 }), raw: true },
  ...themed('filmatte/export', theme => win('', 'macos/sheet-export.png', 'wide', theme)),

  // MacBox
  ...screen('macbox/hero', 'macos/home.png'),
  win('macbox/card', 'macos/home.png', 'card'),
  win('macbox/social', 'macos/home.png', 'social'),
  closeUp('macbox/game', 'macos/game-rdr2.png', [0.11, 0.8]),
  ...themed('macbox/stream', theme => ({
    canvas: 'wide', wall: { theme },
    layers: [
      { type: 'window', src: 'macos/game-eldenring.png', size: WINDOW, x: 42, y: 110, width: 600, radius: RADIUS },
      { type: 'window', src: 'macos/settings-streaming.png', size: [1280, 1216], x: 440, y: 230, width: 360, radius: RADIUS }
    ]
  })),

  // Screencap
  ...screen('screencap/hero', 'macos/editor-main.png'),
  win('screencap/card', 'macos/editor-main.png', 'card'),
  win('screencap/social', 'macos/editor-main.png', 'social'),
  closeUp('screencap/editor', 'macos/editor-main.png', [0.42, 0.84]),
  ...themed('screencap/export', theme => win('', 'macos/sheet-export.png', 'wide', theme))
]

// Tab's pictures go to its own website, not this one (see compose.mjs): the workspace on the
// desktop with the iPhone app beside it, a close-up of the sidebar's tabs, two phones, and the
// link preview.
const TAB = { light: 'macos/workspace-storefront.png', dark: 'macos/workspace-storefront-dark.png' }
SHOTS.push(
  ...[
    // The hero's tile is a third of the page: the window starts further in than the others'.
    ...screen('tab/hero', TAB, { canvas: 'square', left: 320, region: [0, 0.75] }),
    ...themed('tab/phone', theme => ({
      canvas: 'square', wall: { theme, region: [0.7, 1] },
      layers: [{ type: 'iphone', src: 'ios/tabs-list.png', x: 369, y: 236, width: 262, color: theme === 'light' ? 'silver' : 'deep-blue' }]
    })),
    closeUp('tab/tabs-light', TAB.light, [0.1, 0.2]),
    closeUp('tab/tabs-dark', TAB.dark, [0.1, 0.2]),
    ...themed('tab/mobile', theme => ({
      canvas: 'wide', wall: { theme },
      layers: [
        { type: 'iphone', src: 'ios/tabs-list.png', x: 104, y: 84, width: 304, color: 'silver' },
        { type: 'iphone', src: 'ios/terminal-claude.png', x: 432, y: 132, width: 304 }
      ]
    })),
    {
      name: 'tab/social', app: 'tab', canvas: 'social', wall: { theme: 'light' },
      layers: [
        { type: 'window', src: TAB.light, size: WINDOW, x: 70, y: 76, width: 830, radius: RADIUS },
        { type: 'iphone', src: 'ios/tabs-list.png', x: 880, y: 150, width: 250, color: 'silver' }
      ]
    }
  ].map(shot => ({ ...shot, elsewhere: true }))
)

// Snapshot's pictures go to its own website too. Snapshot has no window of its own to show at
// work: it captures the screen. `stage` is a whole desktop (Tab at work, the Dock) shown full
// screen while the app takes a real capture; the capture preview in the library shows it.
const MENU = [1670, -169, 840, 672]
const STAGE = { light: 'macos/workspace-storefront.png', dark: 'macos/workspace-storefront-dark.png' }
SHOTS.push(
  ...[
    ...themed('snapshot/stage', theme => ({
      canvas: 'desk', wall: { theme },
      layers: [
        { type: 'window', app: 'tab', src: STAGE[theme], size: WINDOW, x: 330, y: 170, width: 1440, radius: RADIUS },
        { type: 'dock', icon: 'tab.png', x: 1280, y: 1440 - 10, size: 58 }
      ]
    })),
    // The menu is captured on a stage that carries the menu picture's own wallpaper around where
    // the menu opens (the top right of the screen): MENU is that part of the screen, in points.
    ...themed('snapshot/menu-stage', theme => ({ canvas: 'desk', wall: { theme, rect: [...MENU, 1] }, layers: [] })),
    ...themed('snapshot/menu', theme => ({
      canvas: 'wide', wall: { theme },
      layers: [{ type: 'screen', src: `macos/menubar-save-submenu-desktop${theme === 'dark' ? '-dark' : ''}.png`, size: [5120, 2880], x: -MENU[0], y: -MENU[1], width: 2560, fade: 22 }]
    })),
    // The hero is the screen after a capture: Tab at work, and Snapshot's preview in the corner
    // above the Dock, inside the narrowest cut of the tile.
    ...themed('snapshot/hero', theme => ({
      canvas: 'screen', wall: { theme },
      layers: [
        { type: 'window', app: 'tab', src: STAGE[theme], size: WINDOW, x: 285, y: 145, width: 1188, radius: RADIUS },
        { type: 'window', src: `macos/capture-preview${theme === 'dark' ? '-dark' : ''}.png`, size: [600, 338], x: 742, y: 708, width: 270, radius: 28 },
        { type: 'dock', icon: 'tab.png', x: 650, y: 1000 - 16 }
      ]
    })),
    closeUp('snapshot/setup-light', 'macos/setup-permissions.png', [0.3, 0.5], { size: [1040, 1224], scale: 0.66, radius: 52 }),
    closeUp('snapshot/setup-dark', 'macos/setup-permissions-dark.png', [0.3, 0.5], { size: [1040, 1224], scale: 0.66, radius: 52 })
  ].map(shot => ({ ...shot, elsewhere: true }))
)

// AgentKit's pictures go to its own website as well. It is a package, so the pictures show its
// example app: a document window with the conversation in its inspector, on the right. The hero
// runs off the left edge to keep the conversation whole, and its Dock has no app icon. The page
// cuts the hero square on a phone, from the left, so the Dock sits where both cuts keep it.
const AGENTKIT = { size: [2240, 1520], scale: 0.66, at: [0.42, 0.5], radius: 46 }
SHOTS.push(
  ...[
    ...themed('agentkit/hero', theme => ({
      canvas: 'banner', wall: { theme },
      layers: [
        { type: 'window', src: `macos/wide-conversation${theme === 'dark' ? '-dark' : ''}.png`, size: [3000, 1520], x: -205, y: 92, width: 1575, radius: 46 },
        { type: 'dock', x: 1000, y: 984 }
      ]
    })),
    closeUp('agentkit/reply-light', 'macos/window-conversation.png', [0.8, 0.46], AGENTKIT),
    closeUp('agentkit/reply-dark', 'macos/window-conversation-dark.png', [0.8, 0.46], AGENTKIT),
    closeUp('agentkit/approval-light', 'macos/window-approval.png', [0.8, 0.72], { ...AGENTKIT, scale: 0.8, at: [0.47, 0.47] }),
    closeUp('agentkit/approval-dark', 'macos/window-approval-dark.png', [0.8, 0.72], { ...AGENTKIT, scale: 0.8, at: [0.47, 0.47] })
  ].map(shot => ({ ...shot, elsewhere: true }))
)
