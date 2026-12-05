// The product images: one entry per output file in src/assets/apps/<name>.jpg.
// Canvas: 'wide' is 1600x900 (16:9 hero and full-width shots), 'half' is 1000x800 (5:4 pairs and home tiles).
// Layers: 'macbook' and 'iphone' put a capture in a device frame (x, y, width of the device body);
// 'window' places a capture so `focus` [x, y, width] in capture px lands at `into` [x, y, width] in canvas px.
// Mac captures are 3456x2234 (1728x1117 pt windows), iPhone captures 1206x2622.

const MAC = [3456, 2234]

const VIOLET = [139, 92, 246]
const EMBER = [242, 106, 59]
const COBALT = [61, 95, 214]
const AMBER = [255, 128, 56]
const LAGOON = [32, 150, 170]

const laptopHero = (app, src, tint) => ({
  name: `${app}/hero`, app, tint,
  layers: [{ type: 'macbook', src, x: 260, y: 96, width: 1080 }]
})

const laptopCard = (app, src, tint) => ({
  name: `${app}/card`, app, canvas: 'half', tint, glow: [50, 52],
  layers: [{ type: 'macbook', src, x: 80, y: 150, width: 840 }]
})

const center = (app, name, src, focus, tint, glow = [50, 40]) => ({
  name: `${app}/${name}`, app, canvas: 'half', tint, glow,
  layers: [{ type: 'window', src, size: MAC, focus, into: [0, 0, 1000], fade: ['left', 'right', 'bottom', 'top'], fadeFrom: 86 }]
})

const rightPanel = (app, name, src, tint) => ({
  name: `${app}/${name}`, app, canvas: 'half', tint, glow: [70, 35],
  layers: [{ type: 'window', src, size: MAC, focus: [1456, 0, 2000], into: [-80, 120, 1000], fade: ['left', 'bottom'] }]
})

const BLUE = [47, 111, 228]
const IPHONE = { type: 'iphone', color: 'deep-blue' }

/** Three iPhones in a row, the middle one forward. */
const trio = (name, [left, middle, right], tint = BLUE) => ({
  name: `superroutine/${name}`, app: 'superroutine', tint, glow: [50, 62], sink: 78,
  layers: [
    { ...IPHONE, color: 'silver', src: left, x: 160, y: 150, width: 380, z: 1 },
    { ...IPHONE, src: middle, x: 590, y: 70, width: 420, z: 2 },
    { ...IPHONE, color: 'silver', src: right, x: 1060, y: 150, width: 380, z: 1 }
  ]
})

/** One large iPhone, its lower half sinking into the black. */
const tall = (name, src, tint = BLUE, color = 'deep-blue') => ({
  name: `superroutine/${name}`, app: 'superroutine', canvas: 'half', tint, glow: [50, 55], sink: 70,
  layers: [{ ...IPHONE, color, src, x: 230, y: 90, width: 540 }]
})

export const SHOTS = [
  // Superroutine
  trio('hero', ['habits-dark.png', 'home-dark.png', 'goal-weight-dark.png']),
  {
    name: 'superroutine/card', app: 'superroutine', canvas: 'half', tint: BLUE, glow: [50, 60], sink: 84,
    layers: [
      { ...IPHONE, color: 'silver', src: 'habits-dark.png', x: 160, y: 150, width: 330, z: 1 },
      { ...IPHONE, src: 'home-dark.png', x: 500, y: 100, width: 350, z: 2 }
    ]
  },
  tall('habits-week', 'home-habits-dark.png'),
  tall('mood', 'home-mood-dark.png', [255, 170, 60]),
  tall('day', 'calendar-day-dark.png'),
  tall('list', 'today-list-dark.png', BLUE, 'silver'),
  tall('habit', 'habit-detail-dark.png', [40, 200, 190], 'silver'),
  tall('goal', 'goal-dark.png', [235, 60, 90]),
  trio('streaks', ['home-month-dark.png', 'insights-dark.png', 'home-year-dark.png']),
  tall('month', 'calendar-month-dark.png'),
  tall('weight', 'goal-weight-dark.png', [120, 90, 255], 'silver'),

  // Filmatte
  laptopHero('filmatte', 'hero.png', LAGOON),
  laptopCard('filmatte', 'hero.png', LAGOON),
  center('filmatte', 'motion-detail', 'motion.png', [700, 60, 2000], AMBER),
  center('filmatte', 'vertical-detail', 'vertical.png', [570, 40, 2000], LAGOON),
  rightPanel('filmatte', 'agent-panel', 'agent.png', AMBER),
  center('filmatte', 'agent-viewer', 'agent.png', [575, 60, 2000], AMBER),
  {
    name: 'filmatte/timeline', app: 'filmatte', tint: LAGOON, glow: [50, 45],
    layers: [{ type: 'window', src: 'timeline.png', size: MAC, focus: [0, 0, 3456], into: [180, 120, 1240], fade: ['bottom'], fadeFrom: 80 }]
  },
  center('filmatte', 'captions-detail', 'captions.png', [575, 60, 2000], LAGOON),
  rightPanel('filmatte', 'looks-detail', 'captions.png', AMBER),
  {
    name: 'filmatte/workspace', app: 'filmatte', tint: AMBER, glow: [50, 55],
    layers: [{ type: 'macbook', src: 'agent.png', x: 260, y: 96, width: 1080 }]
  },
  {
    name: 'filmatte/export', app: 'filmatte', tint: LAGOON, glow: [50, 60],
    layers: [{ type: 'macbook', src: 'export.png', x: 260, y: 96, width: 1080 }]
  },

  // MacBox
  laptopHero('macbox', 'hero.png', VIOLET),
  laptopCard('macbox', 'hero.png', VIOLET),
  {
    name: 'macbox/download', app: 'macbox', canvas: 'half', tint: VIOLET, glow: [25, 35],
    layers: [{ type: 'window', src: 'download.png', size: MAC, focus: [0, 600, 2000], into: [80, 0, 1000], fade: ['right', 'bottom'], fadeFrom: 80 }]
  },
  {
    name: 'macbox/library-detail', app: 'macbox', canvas: 'half', tint: VIOLET, glow: [25, 35],
    layers: [{ type: 'window', src: 'library.png', size: MAC, focus: [0, 0, 2000], into: [80, 120, 1000], fade: ['right', 'bottom'] }]
  },
  {
    name: 'macbox/game', app: 'macbox', tint: VIOLET, glow: [50, 45],
    layers: [{ type: 'window', src: 'game.png', size: MAC, focus: [0, 0, 3456], into: [180, 120, 1240], fade: ['bottom'], fadeFrom: 80 }]
  },
  {
    name: 'macbox/library', app: 'macbox', tint: VIOLET, glow: [50, 60],
    layers: [{ type: 'macbook', src: 'library.png', x: 260, y: 96, width: 1080 }]
  },
  {
    name: 'macbox/mac-native', app: 'macbox', canvas: 'half', tint: [214, 220, 60], glow: [25, 35],
    layers: [{ type: 'window', src: 'game-cyberpunk.png', size: MAC, focus: [0, 1150, 2000], into: [80, 120, 1000], fade: ['right', 'bottom'] }]
  },
  {
    name: 'macbox/mac-badge', app: 'macbox', canvas: 'half', tint: VIOLET, glow: [50, 45],
    layers: [{ type: 'window', src: 'library.png', size: MAC, focus: [1130, 230, 2000], into: [0, 0, 1000], fade: ['right', 'bottom', 'left', 'top'], fadeFrom: 78 }]
  },
  {
    name: 'macbox/stream', app: 'macbox', tint: VIOLET, glow: [50, 50],
    layers: [
      { type: 'macbook', src: 'game.png', x: 60, y: 160, width: 960 },
      { type: 'window', src: 'stream.png', size: [1280, 1216], focus: [0, 0, 1280], into: [890, 196, 640], radius: 52 }
    ]
  },

  // Screencap
  laptopHero('screencap', 'hero.png', COBALT),
  laptopCard('screencap', 'hero.png', COBALT),
  {
    name: 'screencap/zoom-detail', app: 'screencap', canvas: 'half', tint: EMBER, glow: [55, 40],
    layers: [{ type: 'window', src: 'zoom.png', size: MAC, focus: [1000, 60, 2000], into: [0, 0, 1000], fade: ['left', 'right', 'bottom', 'top'], fadeFrom: 86 }]
  },
  {
    name: 'screencap/motion-detail', app: 'screencap', canvas: 'half', tint: COBALT, glow: [25, 35],
    layers: [{ type: 'window', src: 'cursor.png', size: MAC, focus: [0, 0, 2000], into: [80, 120, 1000], fade: ['right', 'bottom'] }]
  },
  {
    name: 'screencap/editor', app: 'screencap', tint: EMBER, glow: [55, 45],
    layers: [{ type: 'window', src: 'backgrounds.png', size: MAC, focus: [0, 0, 3456], into: [180, 120, 1240], fade: ['bottom'], fadeFrom: 80 }]
  },
  {
    name: 'screencap/backgrounds-detail', app: 'screencap', canvas: 'half', tint: EMBER, glow: [25, 35],
    layers: [{ type: 'window', src: 'backgrounds.png', size: MAC, focus: [0, 0, 2000], into: [80, 120, 1000], fade: ['right', 'bottom'] }]
  },
  {
    name: 'screencap/mockup-detail', app: 'screencap', canvas: 'half', tint: EMBER, glow: [70, 35],
    layers: [{ type: 'window', src: 'mockup.png', size: MAC, focus: [1456, 0, 2000], into: [-80, 120, 1000], fade: ['left', 'bottom'] }]
  },
  {
    name: 'screencap/projects', app: 'screencap', tint: COBALT, glow: [50, 50],
    layers: [
      { type: 'macbook', src: 'mockup.png', x: 60, y: 160, width: 960 },
      { type: 'window', src: 'welcome.png', size: [1600, 1054], focus: [0, 0, 1600], into: [740, 300, 800], radius: 52 }
    ]
  },
  {
    name: 'screencap/export', app: 'screencap', tint: EMBER, glow: [50, 60],
    layers: [{ type: 'macbook', src: 'export.png', x: 260, y: 96, width: 1080 }]
  }
]
