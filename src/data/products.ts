import type { ImageMetadata } from 'astro'
import tabImage from '../assets/apps/tab.png'
import filmatteIcon from '../assets/icons/filmatte.png'
import macboxIcon from '../assets/icons/macbox.png'
import screencapIcon from '../assets/icons/screencap.png'
import snapshotIcon from '../assets/icons/snapshot.png'
import superroutineIcon from '../assets/icons/superroutine.png'
import tabIcon from '../assets/icons/tab.png'

/** Composed product images, rendered by scripts/shots/compose.mjs into src/assets/apps/<app>/. */
const SHOTS = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/apps/*/*.jpg',
  { eager: true }
)

function shot(name: string): ImageMetadata {
  const image = SHOTS[`../assets/apps/${name}.jpg`]
  if (!image)
    throw new Error(
      `No product image ${name}; run node scripts/shots/compose.mjs`
    )
  return image.default
}

/** A composed product image from scripts/shots, sized for the product page tile it sits in. */
export interface Shot {
  src: ImageMetadata
  alt: string
}

export interface ProductSection {
  /** States a benefit. */
  title: string
  lead: string
  detail?: string
  /** One shot beside the words (wide canvas), or two: one above the words (top) and one beside them (square). */
  shots?: Shot[]
}

/** One line in the product page's feature grid, with a Stroke icon from @hugocxl/icons. */
export interface Feature {
  icon: string
  title: string
  text: string
}

export interface Product {
  id: string
  name: string
  /** Where the product page is served. */
  domain: string
  /** One line for tiles. */
  summary: string
  /** The page title after the name: what it is in about 40 characters, for search results. */
  title: string
  /** schema.org applicationCategory, one of the values Google lists for software apps. */
  category: string
  /** The benefit, as the section heading on the home page. */
  headline: string
  /** The product page hero: plain words, then the accent phrase. */
  hero: { text: string; accent: string }
  /** What it is, in ink. */
  lead: string
  /** The detail that follows, in muted. */
  detail: string
  /** Three short claims beside the overview on the product page: a name, then the line. */
  highlights: { title: string; text: string }[]
  /** Product page sections, 4 to 6. */
  sections: ProductSection[]
  /** Platforms and requirements, as a label. */
  platform: string
  /** Said plainly when the app is not finished. */
  status?: string
  /** iOS apps come from the App Store, not a download. */
  appStore?: boolean
  /** The opening picture beside the headline (hero canvas). */
  image?: { src: ImageMetadata; alt: string }
  /** The link preview (og:image), 1200×630. */
  social: Shot
  /** The 5:4 tile on the home page; falls back to `image`. */
  card?: { src: ImageMetadata; alt: string }
  /** Two shots for the overview row after the opening: top, then square. */
  gallery?: Shot[]
  /** The app icon, 512 px PNG rendered from the app's design/icon/AppIcon.svg, in src/assets/icons/. */
  icon?: ImageMetadata
  /** Eight features for the product page grid, each a short claim from the sections above. */
  features?: Feature[]
  /** Answers to common questions, shown as the support section of the product page. */
  faq?: { question: string; answer: string }[]
}

/** Apps in the subscription. Claims come from each app's README; keep them in step. */
export const PAID_APPS: Product[] = [
  {
    id: 'superroutine',
    icon: superroutineIcon,
    name: 'SuperRoutine',
    domain: 'superroutine.hugocxl.com',
    title: 'Calendar, tasks, habits and mood in one list',
    category: 'LifestyleApplication',
    summary:
      'Your calendar, reminders, tasks, habits and moods in one daily list.',
    headline: 'SuperRoutine puts your whole day in one list.',
    hero: {
      text: 'Your calendar, reminders and tasks,',
      accent: 'in one calm daily list.'
    },
    lead: 'Calendar events, reminders and tasks in a single checklist, next to your habits and mood.',
    detail:
      'Unfinished tasks roll over to tomorrow, and insights show your streaks and completion by week, month or year.',
    highlights: [
      {
        title: 'A Home you arrange',
        text: 'A Home dashboard you arrange yourself.'
      },
      { title: 'Your own iCloud', text: 'Syncs through your own iCloud.' },
      {
        title: 'The apps you already use',
        text: 'Reads the Calendar and Reminders you already use.'
      }
    ],
    sections: [
      {
        title: 'One list for today',
        lead: 'Events, reminders and tasks sit in one checklist, grouped into morning, afternoon and evening.',
        detail: 'Unfinished tasks roll over to tomorrow, so nothing slips.',
        shots: [
          {
            src: shot('superroutine/day'),
            alt: 'SuperRoutine’s day view: a now-line at 9:41 across the morning’s events and reminders, with today’s habits below.'
          },
          {
            src: shot('superroutine/list'),
            alt: 'Today’s to-dos in SuperRoutine, with a passport renewal carried over from an earlier day.'
          }
        ]
      },
      {
        title: 'Habits and mood next to your plans',
        lead: 'Check off daily habits and log how you feel in the same place.',
        detail: 'A daily summary shows how the day went.',
        shots: [
          {
            src: shot('superroutine/habit'),
            alt: 'A Meditate habit in SuperRoutine: a 17-day streak, 90 percent this month and the last 26 weeks.'
          },
          {
            src: shot('superroutine/mood'),
            alt: 'Mood check-in and the monthly mood grid, averaging 3.8.'
          }
        ]
      },
      {
        title: 'See your streaks',
        lead: 'Insights show streaks, completion and mood by day, week, month, year or all time.',
        shots: [
          {
            src: shot('superroutine/streaks'),
            alt: 'Three iPhones with SuperRoutine insights: monthly completion, the week’s completion chart and a yearly grid.'
          }
        ]
      },
      {
        title: 'Your data, your iCloud',
        lead: 'SuperRoutine reads the Calendar and Reminders you already use and syncs through your own iCloud.',
        detail: 'Arrange the Home dashboard the way you like it.',
        shots: [
          {
            src: shot('superroutine/month'),
            alt: 'A November month view in SuperRoutine, full of calendar events.'
          },
          {
            src: shot('superroutine/goal'),
            alt: 'A Launch my portfolio goal at 63 percent, with its habit and scheduled tasks.'
          }
        ]
      }
    ],
    faq: [
      {
        question: 'How do I customize my dashboard?',
        answer:
          'Tap the edit button to enter customization mode. Add widgets from the library, remove the ones you don’t need and reorder them by dragging. To start fresh, use the reset option to restore the default layout.'
      },
      {
        question: 'How do I sync my calendar and reminders?',
        answer:
          'SuperRoutine reads Apple Calendar and Apple Reminders. The first time you open it, you’re asked to grant access; after that your events and reminders appear in your list next to your tasks and habits. You can change this any time in Settings > Privacy & Security > Calendars and Reminders. If you use Google Calendar, add it to Apple Calendar first.'
      },
      {
        question: 'How do I create and manage habits?',
        answer:
          'Tap the add button and choose Habit. Set a daily, weekly or custom repeat. Habits appear in your list alongside events and tasks, and you complete them by tapping.'
      },
      {
        question: 'How does mood tracking work?',
        answer:
          'Add the Mood Entry widget to your dashboard to log how you feel during the day. The Monthly Mood widget shows your entries over time so you can spot patterns.'
      },
      {
        question: 'What do the completion widgets show?',
        answer:
          'The Daily widget shows today’s progress, Weekly and Monthly show broader trends, and Yearly shows a contribution grid of your whole year.'
      },
      {
        question: 'Why aren’t my calendar events showing?',
        answer:
          'First check that SuperRoutine has permission in Settings > Privacy & Security > Calendars. If it does, force-close and reopen the app, and make sure the events exist in Apple Calendar and not only in a third-party app. If they still don’t appear, email me with your device model and iOS version.'
      },
      {
        question: 'Is my data secure?',
        answer:
          'Your tasks, habits and moods stay on your device and sync through your own iCloud. Calendar and Reminders are read through Apple’s APIs and only with the access you grant. I don’t sell or share your data. The privacy page has the details.'
      },
      {
        question: 'How do I cancel or manage my subscription?',
        answer:
          'SuperRoutine comes with the hugocxl.com subscription. If you bought it on the website, cancel on your subscription page. If you bought it in the App Store, go to Settings > your name > Subscriptions. You keep access until the end of the period you paid for.'
      },
      {
        question: 'Does SuperRoutine drain my battery?',
        answer:
          'It’s built to be light and uses Apple’s background refresh to stay in step with Calendar and Reminders. If you see unusual use, check Settings > Battery and write to me.'
      },
      {
        question: 'Can I export or back up my data?',
        answer:
          'Tasks and habits you create live on your device and in your iCloud device backup. Calendar events and reminders live in Apple’s apps and sync through iCloud. More export options may come later.'
      }
    ],
    features: [
      {
        icon: 'checklist',
        title: 'One daily list',
        text: 'Events, reminders and tasks together.'
      },
      {
        icon: 'refresh',
        title: 'Rolls over',
        text: 'Unfinished tasks move to tomorrow.'
      },
      {
        icon: 'repeat',
        title: 'Habits',
        text: 'Daily, weekly or custom repeats.'
      },
      {
        icon: 'smile',
        title: 'Mood',
        text: 'Log how you feel during the day.'
      },
      {
        icon: 'chart-bar',
        title: 'Insights',
        text: 'Streaks and completion by week, month or year.'
      },
      { icon: 'target', title: 'Goals', text: 'See how far along you are.' },
      {
        icon: 'layout-grid',
        title: 'Your dashboard',
        text: 'Arrange Home the way you like it.'
      },
      {
        icon: 'cloud',
        title: 'Your iCloud',
        text: 'Syncs through your own iCloud.'
      }
    ],
    platform: 'iPhone · iOS 26',
    gallery: [
      {
        src: shot('superroutine/habits-week'),
        alt: 'Habits this week at 64 percent and 30-day habit adherence at 84 percent, on an iPhone.'
      },
      {
        src: shot('superroutine/weight'),
        alt: 'A weight goal in SuperRoutine: 81.7 kg toward 78 kg, ahead of pace, with a trend chart.'
      }
    ],
    status: 'Coming to the App Store.',
    appStore: true,
    social: {
      src: shot('superroutine/social'),
      alt: 'SuperRoutine on three iPhones: the week’s completion, today’s completion ring and a month of events.'
    },
    card: {
      src: shot('superroutine/card'),
      alt: 'SuperRoutine on two iPhones: today’s habits and the daily completion ring.'
    },
    image: {
      src: shot('superroutine/hero'),
      alt: 'Three iPhones showing SuperRoutine: today’s habits, the daily completion ring with mood, and a weight goal with its trend.'
    }
  },
  {
    id: 'filmatte',
    icon: filmatteIcon,
    name: 'Filmatte',
    domain: 'filmatte.hugocxl.com',
    title: 'Video editor for the Mac with an AI agent',
    category: 'MultimediaApplication',
    summary: 'A video editor for the Mac with an AI agent built in.',
    headline:
      'Filmatte edits video with an AI agent that uses the same tools you do.',
    hero: {
      text: 'A native video editor for the Mac,',
      accent: 'with an agent that edits beside you.'
    },
    lead: 'A native video editor for the Mac with a multitrack timeline, camera LUTs, captions and a render queue.',
    detail:
      'The built-in agent runs on your installed Claude Code or Codex and can read, edit, lay out and export the project like you can, committing each change as one undo step.',
    highlights: [
      {
        title: 'Editable motion graphics',
        text: 'Text, shapes, lower thirds, chapter cards and charts.'
      },
      { title: 'Untouched media', text: 'Original media is never modified.' },
      {
        title: 'A render queue',
        text: 'Queue several exports at once: 4K, Shorts, Reels and ProRes.'
      }
    ],
    sections: [
      {
        title: 'The agent has the same tools you do',
        lead: 'Ask for a rough cut, captions or a lower third, and the agent works in your project with the editor’s own read, edit, analysis, layout and export tools.',
        detail:
          'It runs on the Claude Code or Codex CLI you already have installed. Every change it makes lands as one undo step, and rendered reviews are staged for you to check first.',
        shots: [
          {
            src: shot('filmatte/agent-panel'),
            alt: 'The Filmatte agent panel: a request for a golden hour look and a slow push-in, and the nine tools the agent used.'
          },
          {
            src: shot('filmatte/agent-viewer'),
            alt: 'The road shot after the agent’s edit: a warm golden hour look over a sunset road.'
          }
        ]
      },
      {
        title: 'A timeline built for real projects',
        lead: 'Multiple video and audio tracks, camera LUTs and creative looks, dialogue processing and feathered adjustments with easing.',
        detail:
          'Motion graphics stay editable: text, shapes, images, masked groups, lower thirds, chapter cards and charts.',
        shots: [
          {
            src: shot('filmatte/timeline'),
            alt: 'The Filmatte timeline: graphics, captions, two effects tracks, picture in picture and three audio tracks, with a Golden Hour adjustment and its keyframes.'
          }
        ]
      },
      {
        title: 'Captions written on your Mac',
        lead: 'Filmatte listens to your clips and writes captions that follow along word by word.',
        detail:
          'Transcription runs on this Mac, so your footage never leaves it.',
        shots: [
          {
            src: shot('filmatte/captions-detail'),
            alt: 'A word-by-word caption over an island view, with the current word highlighted.'
          },
          {
            src: shot('filmatte/looks-detail'),
            alt: 'Caption looks in the Filmatte inspector: Creator, Bold Pop, Documentary, Cinematic, Newsroom, Neon, Minimal and Terminal.'
          }
        ]
      },
      {
        title: 'A calm workspace that stays put',
        lead: 'Media, selects and transcript on the left, inspector and agent on the right, playback and timeline fixed in the middle.',
        detail: 'Nothing floats, and nothing moves while you work.',
        shots: [
          {
            src: shot('filmatte/workspace'),
            alt: 'Filmatte on a MacBook Pro: media on the left, the viewer and timeline in the middle, the agent on the right.'
          }
        ]
      },
      {
        title: 'Export everything in one go',
        lead: 'Queue several delivery presets, such as 4K, Shorts, Reels and ProRes, and they render one after another.',
        detail: 'Original media is never modified.',
        shots: [
          {
            src: shot('filmatte/export'),
            alt: 'The Filmatte export sheet on a MacBook Pro, with YouTube 4K rendering and ProRes, Shorts, Reels and TikTok queued.'
          }
        ]
      }
    ],
    features: [
      {
        icon: 'sparkles',
        title: 'Built-in agent',
        text: 'Runs on the Claude Code or Codex you have.'
      },
      {
        icon: 'undo',
        title: 'One undo step',
        text: 'Every change the agent makes can be undone.'
      },
      {
        icon: 'timeline',
        title: 'Multitrack timeline',
        text: 'Video and audio tracks, with feathered adjustments.'
      },
      {
        icon: 'swatch-palette',
        title: 'Looks and LUTs',
        text: 'Camera LUTs and creative looks for every clip.'
      },
      {
        icon: 'captions',
        title: 'Captions',
        text: 'Written on your Mac, word by word.'
      },
      {
        icon: 'text-box',
        title: 'Motion graphics',
        text: 'Lower thirds, chapter cards and charts that stay editable.'
      },
      {
        icon: 'lock',
        title: 'Untouched media',
        text: 'Your original files are never modified.'
      },
      {
        icon: 'upload',
        title: 'Render queue',
        text: '4K, Shorts, Reels and ProRes in one go.'
      }
    ],
    platform: 'Mac · macOS 27 · Apple silicon',
    gallery: [
      {
        src: shot('filmatte/motion-detail'),
        alt: 'An editable section title, “Into Khao Sok”, over a lake at dusk, selected on the graphics track.'
      },
      {
        src: shot('filmatte/vertical-detail'),
        alt: 'A vertical 9:16 cut of the same project with a two-line caption.'
      }
    ],
    social: {
      src: shot('filmatte/social'),
      alt: 'The Filmatte window, editing an island travel film.'
    },
    card: {
      src: shot('filmatte/card'),
      alt: 'Filmatte on a MacBook Pro, editing an island travel film.'
    },
    image: {
      src: shot('filmatte/hero'),
      alt: 'Filmatte on a MacBook Pro: an aerial beach shot with a callout and word-by-word caption, the media list, a multitrack timeline and the inspector.'
    }
  },
  {
    id: 'screencap',
    icon: screencapIcon,
    name: 'ScreenCap',
    domain: 'screencap.hugocxl.com',
    title: 'Screen recorder for the Mac with Metal effects',
    category: 'MultimediaApplication',
    summary:
      'Screen recording with webcam, cursor tracking and Metal effects, kept on your Mac.',
    headline:
      'ScreenCap records your screen and keeps every frame on your Mac.',
    hero: {
      text: 'Screen recordings that look produced,',
      accent: 'and never leave your Mac.'
    },
    lead: 'Record a display, a window or an area with system audio, microphone, webcam and cursor and keyboard tracking.',
    detail:
      'Then add backgrounds, auto-zoom, cursor styles and motion blur with Metal effects that look the same in preview and export.',
    highlights: [
      {
        title: 'Projects you can keep',
        text: 'Projects are self-contained bundles with voiceovers and autosave.'
      },
      {
        title: 'Hardware export',
        text: 'Hardware-accelerated H.264 and HEVC export.'
      },
      { title: 'Kept on your Mac', text: 'Nothing is uploaded anywhere.' }
    ],
    sections: [
      {
        title: 'Capture everything at once',
        lead: 'A display, a window or an area, with system audio, your microphone and a webcam overlay.',
        detail:
          'Cursor and keyboard input are tracked too, so the edit can follow what you did.',
        shots: [
          {
            src: shot('screencap/editor'),
            alt: 'The ScreenCap editor: a website recording on an orange gradient, the background palette on the left and zoom segments on the timeline.'
          }
        ]
      },
      {
        title: 'Effects that match on export',
        lead: 'Backgrounds, cursor styles, auto-zoom, the camera overlay and motion blur render with Metal.',
        detail:
          'What you see in the preview is what you get in the file, frame for frame.',
        shots: [
          {
            src: shot('screencap/backgrounds-detail'),
            alt: 'The ScreenCap background palette: 36 gradients, with one applied behind the recording.'
          },
          {
            src: shot('screencap/mockup-detail'),
            alt: 'The recording inside a MacBook Pro mockup, with the layout, mockup and shadow settings beside it.'
          }
        ]
      },
      {
        title: 'Projects you can keep',
        lead: 'Each recording is a self-contained project with its voiceovers, saved as you go.',
        detail:
          'Export with hardware-accelerated H.264 or HEVC when you’re ready.',
        shots: [
          {
            src: shot('screencap/projects'),
            alt: 'The ScreenCap welcome window with recent projects, in front of a MacBook Pro showing the editor.'
          }
        ]
      },
      {
        title: 'Private by design',
        lead: 'Recording, editing and export all happen on your Mac.',
        detail: 'Nothing is uploaded anywhere.',
        shots: [
          {
            src: shot('screencap/export'),
            alt: 'The ScreenCap export sheet on a MacBook Pro: MP4 at 4K, Studio quality, about 36 seconds to render.'
          }
        ]
      }
    ],
    features: [
      {
        icon: 'monitor',
        title: 'Any part of the screen',
        text: 'A display, a window or an area.'
      },
      {
        icon: 'microphone',
        title: 'Audio and webcam',
        text: 'System audio, your microphone and a camera overlay.'
      },
      {
        icon: 'cursor-motion',
        title: 'Cursor tracking',
        text: 'Cursor and keyboard input are recorded too.'
      },
      {
        icon: 'zoom-in',
        title: 'Auto-zoom',
        text: 'The edit follows what you did.'
      },
      {
        icon: 'swatch-palette',
        title: 'Backgrounds',
        text: 'Gradients and mockups behind your recording.'
      },
      {
        icon: 'zap',
        title: 'Metal effects',
        text: 'Preview and export match, frame for frame.'
      },
      {
        icon: 'folder',
        title: 'Projects',
        text: 'Self-contained, with voiceovers and autosave.'
      },
      {
        icon: 'shield-check',
        title: 'Private',
        text: 'Nothing is uploaded anywhere.'
      }
    ],
    platform: 'Mac · macOS 26 · Apple silicon',
    gallery: [
      {
        src: shot('screencap/zoom-detail'),
        alt: 'An auto-zoom in ScreenCap, close on a click with its ripple.'
      },
      {
        src: shot('screencap/motion-detail'),
        alt: 'ScreenCap camera tracking, cursor smoothing and cinematic motion blur, with the blur visible in the preview.'
      }
    ],
    social: {
      src: shot('screencap/social'),
      alt: 'The ScreenCap editor window, with a website recording on a gradient.'
    },
    card: {
      src: shot('screencap/card'),
      alt: 'The ScreenCap editor on a MacBook Pro.'
    },
    image: {
      src: shot('screencap/hero'),
      alt: 'The ScreenCap editor on a MacBook Pro: a website recording on a blue-violet gradient, the background palette and zoom segments on the timeline.'
    }
  },
  {
    id: 'macbox',
    icon: macboxIcon,
    name: 'MacBox',
    domain: 'macbox.hugocxl.com',
    title: 'Play Windows Steam games on Apple silicon',
    category: 'UtilitiesApplication',
    summary:
      'Play Windows Steam games on Apple silicon, or stream them from another Mac.',
    headline:
      'MacBox plays your Windows Steam games on a Mac, or streams them from another one.',
    hero: {
      text: 'Your Windows Steam games on your Mac,',
      accent: 'one click from Play.'
    },
    lead: 'Open MacBox, click Play and the game starts.',
    detail:
      'It sets up Wine, Rosetta 2, D3DMetal, Steam and publisher launchers for you, and tunes graphics for each Mac.',
    highlights: [
      {
        title: 'One setup per game',
        text: 'Each game gets its own isolated setup, and Steam sign-in happens inside MacBox.'
      },
      {
        title: 'Mac versions too',
        text: 'Games with a Mac version play that version, from the same Play button.'
      },
      {
        title: 'Streaming between Macs',
        text: 'Stream from another Mac on your network with hardware HEVC encoding.'
      }
    ],
    sections: [
      {
        title: 'Nothing to configure',
        lead: 'MacBox handles Wine, Rosetta 2, Apple’s D3DMetal, Steam and publisher launchers.',
        detail:
          'Each game gets its own isolated setup, and graphics settings are tuned for the Mac it runs on.',
        shots: [
          {
            src: shot('macbox/game'),
            alt: 'Red Dead Redemption 2 in MacBox: full-window art, the game’s details and one Play button, ready on this Mac.'
          }
        ]
      },
      {
        title: 'Sign in to Steam once',
        lead: 'Sign in with your password or a QR code, inside MacBox.',
        detail:
          'Your library shows up with what’s installed, what’s downloading and what you played last.',
        shots: [
          {
            src: shot('macbox/library'),
            alt: 'The MacBox library on a MacBook Pro: 220 games in a grid with filters for installed, Steam library, Mac native and free games.'
          }
        ]
      },
      {
        title: 'Mac versions included',
        lead: 'When a game has a Mac version, such as Cyberpunk 2077, MacBox plays that version.',
        detail:
          'Same sign-in, same Play button, same per-Mac settings. Steam for Mac runs out of sight.',
        shots: [
          {
            src: shot('macbox/mac-native'),
            alt: 'Cyberpunk 2077 in MacBox, marked Mac Native, ready to play on this Mac.'
          },
          {
            src: shot('macbox/mac-badge'),
            alt: 'Game cards in the MacBox library, with a Mac badge on Cyberpunk 2077 and Owned on Counter-Strike 2.'
          }
        ]
      },
      {
        title: 'Stream from your other Mac',
        lead: 'Run the game on your most powerful Mac and play it on another one on the same network.',
        detail:
          'A private virtual display, hardware HEVC encoding and Wi-Fi that avoids AirDrop interference keep it smooth. Macs on the same Apple ID pair on their own.',
        shots: [
          {
            src: shot('macbox/stream'),
            alt: 'A MacBook Pro running a game next to the MacBox streaming settings, with a pairing code for another Mac.'
          }
        ]
      }
    ],
    features: [
      {
        icon: 'play',
        title: 'One Play button',
        text: 'Click Play and the game starts.'
      },
      {
        icon: 'cpu',
        title: 'Nothing to set up',
        text: 'Wine, Rosetta 2 and D3DMetal, handled for you.'
      },
      {
        icon: 'layers',
        title: 'Isolated games',
        text: 'Each game gets its own setup.'
      },
      {
        icon: 'gauge-high',
        title: 'Tuned per Mac',
        text: 'Graphics settings fit the Mac it runs on.'
      },
      {
        icon: 'lock',
        title: 'Steam sign-in',
        text: 'With a password or a QR code, inside MacBox.'
      },
      {
        icon: 'apple',
        title: 'Mac versions',
        text: 'Games with a Mac version play that one.'
      },
      {
        icon: 'cast',
        title: 'Stream between Macs',
        text: 'Run on one Mac, play on another.'
      },
      {
        icon: 'wifi',
        title: 'Smooth streaming',
        text: 'Hardware HEVC encoding on your own network.'
      }
    ],
    platform: 'Mac · Apple silicon',
    gallery: [
      {
        src: shot('macbox/download'),
        alt: 'Elden Ring in MacBox, downloading on this Mac at 33 percent.'
      },
      {
        src: shot('macbox/library-detail'),
        alt: 'The top of the MacBox library: filters, 220 games and the first cards.'
      }
    ],
    social: {
      src: shot('macbox/social'),
      alt: 'The MacBox window, with Red Dead Redemption 2 ready to play.'
    },
    card: {
      src: shot('macbox/card'),
      alt: 'MacBox on a MacBook Pro, with Red Dead Redemption 2 ready to play.'
    },
    image: {
      src: shot('macbox/hero'),
      alt: 'MacBox on a MacBook Pro: a large Play banner for Red Dead Redemption 2 and rows of games on your Macs and in your Steam library.'
    }
  }
]

export interface FreeApp {
  name: string
  href: string
  /** Platform or kind, as a label. */
  label: string
  description: string
  image?: { src: ImageMetadata; alt: string }
  /** The app icon, square, shown on tiles. */
  icon?: ImageMetadata
}

export const FREE_APPS: FreeApp[] = [
  {
    name: 'Tab',
    icon: tabIcon,
    href: 'https://hugocxl.github.io/tab/',
    label: 'Mac · Free and open source',
    description:
      'A native terminal multiplexer and agent development environment for the Mac.',
    image: {
      src: tabImage,
      alt: 'The Tab window with terminals and an agent side by side.'
    }
  },
  {
    name: 'Snapshot',
    icon: snapshotIcon,
    href: 'https://snapshot.hugocxl.com/',
    label: 'Mac · Free',
    description:
      'Capture your Mac’s screen with both Command keys and paste the file path into your tools.'
  },
  {
    name: 'Agentkit',
    href: 'https://hugocxl.github.io/agentkit/',
    label: 'Swift package · Open source',
    description:
      'Native AI conversations for Mac apps, on the local Claude Code and Codex CLIs.'
  }
]

export function productUrl(product: Product): string {
  return `https://${product.domain}/`
}
