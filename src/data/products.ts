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
  '../assets/apps/*/*.{jpg,png}',
  { eager: true }
)

export function shot(name: string): ImageMetadata {
  const image =
    SHOTS[`../assets/apps/${name}.jpg`] ?? SHOTS[`../assets/apps/${name}.png`]
  if (!image)
    throw new Error(
      `No product image ${name}; run node scripts/shots/compose.mjs`
    )
  return image.default
}

/**
 * A composed product image from scripts/shots, sized for the product page tile it sits in.
 * A picture on a wallpaper has a second file for the dark theme.
 */
export interface Shot {
  src: ImageMetadata
  dark?: ImageMetadata
  alt: string
}

/** A picture composed once per theme: `<name>-light` and `<name>-dark`. */
export function themed(name: string, alt: string): Shot {
  return { src: shot(`${name}-light`), dark: shot(`${name}-dark`), alt }
}

export interface ProductSection {
  /** States a benefit. */
  title: string
  lead: string
  detail?: string
  /**
   * A picture beside the words (wide canvas). Two sections per app have one, never two in a row:
   * a close-up on no ground, then a window or phones on the wallpaper. The others are words alone.
   */
  shot?: Shot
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
  /** The benefit, as one sentence: it opens the text section in the middle of the product page. */
  headline: string
  /** The product page hero: plain words, then the accent phrase. */
  hero: { text: string; accent: string }
  /** What it is, in ink. */
  lead: string
  /** The detail that follows, in muted. */
  detail: string
  /** Three short claims under the benefit on the product page: a name, then the line. */
  highlights: { title: string; text: string }[]
  /** Product page sections, 4 to 6. */
  sections: ProductSection[]
  /** Platforms and requirements, as a label. */
  platform: string
  /** Said plainly when the app is not finished. */
  status?: string
  /** iOS apps come from the App Store, not a download. */
  appStore?: boolean
  /** The opening picture beside the headline: the app's window on the desktop, with a Dock. */
  image?: Shot
  /** The iPhone app, on the tile after `image`, on the same wallpaper. */
  phone?: Shot
  /** The picture beside the app's words on the studio page. */
  studio: Shot
  /** The link preview (og:image), 1200×630. */
  social: Shot
  /** The 5:4 tile on the home page; falls back to `image`. */
  card?: { src: ImageMetadata; alt: string }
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
        shot: themed(
          'superroutine/day',
          'A close-up of the SuperRoutine window on a Mac: today’s list, from Meditate at 7:30 to Call the bank, beside the day’s timeline.'
        )
      },
      {
        title: 'Habits and mood next to your plans',
        lead: 'Check off daily habits and log how you feel in the same place.',
        detail: 'A daily summary shows how the day went.'
      },
      {
        title: 'See your streaks',
        lead: 'Insights show streaks, completion and mood by day, week, month, year or all time.'
      },
      {
        title: 'Your data, your iCloud',
        lead: 'SuperRoutine reads the Calendar and Reminders you already use and syncs through your own iCloud.',
        detail: 'Arrange the Home dashboard the way you like it.',
        shot: themed(
          'superroutine/home',
          'Two iPhones showing SuperRoutine: today’s day score with the week’s habits and health tiles, and the sheet that picks the widgets for the panel.'
        )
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
    status: 'Coming to the App Store.',
    appStore: true,
    studio: themed(
      'studio/superroutine',
      'SuperRoutine on two iPhones: the plan with goals and the week’s load, and the week’s completion.'
    ),
    social: {
      src: shot('superroutine/social'),
      alt: 'SuperRoutine on three iPhones: the week’s completion, today’s day score with the week’s habits, and goals with the week’s load.'
    },
    card: {
      src: shot('superroutine/card'),
      alt: 'SuperRoutine on two iPhones: the week’s completion and today’s day score.'
    },
    image: themed(
      'superroutine/hero',
      'The SuperRoutine window on a Mac desktop: today’s list on the left and the week plan beside it.'
    ),
    phone: themed(
      'superroutine/phone',
      'SuperRoutine on an iPhone: today’s day score, the week’s habits and health tiles.'
    )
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
        shot: {
          src: shot('filmatte/workspace'),
          alt: 'A close-up of the Filmatte agent panel: a request for a golden hour look and a slow push-in, and the tools the agent used.'
        }
      },
      {
        title: 'A timeline built for real projects',
        lead: 'Multiple video and audio tracks, camera LUTs and creative looks, dialogue processing and feathered adjustments with easing.',
        detail:
          'Motion graphics stay editable: text, shapes, images, masked groups, lower thirds, chapter cards and charts.'
      },
      {
        title: 'Captions written on your Mac',
        lead: 'Filmatte listens to your clips and writes captions that follow along word by word.',
        detail:
          'Transcription runs on this Mac, so your footage never leaves it.'
      },
      {
        title: 'A calm workspace that stays put',
        lead: 'Media, selects and transcript on the left, inspector and agent on the right, playback and timeline fixed in the middle.',
        detail: 'Nothing floats, and nothing moves while you work.'
      },
      {
        title: 'Export everything in one go',
        lead: 'Queue several delivery presets, such as 4K, Shorts, Reels and ProRes, and they render one after another.',
        detail: 'Original media is never modified.',
        shot: themed(
          'filmatte/export',
          'The Filmatte export sheet: delivery settings on the left and the render queue on the right.'
        )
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
    studio: {
      src: shot('studio/filmatte'),
      alt: 'A close-up of the Filmatte timeline: graphics, captions, an effects track and video clips under the playhead.'
    },
    social: {
      src: shot('filmatte/social'),
      alt: 'The Filmatte window, editing a coast road film.'
    },
    card: {
      src: shot('filmatte/card'),
      alt: 'The Filmatte window, editing a coast road film.'
    },
    image: themed(
      'filmatte/hero',
      'The Filmatte window on a Mac desktop: a coastal shot with a lower third and a highlighted caption, the media list and a timeline with graphics, captions and effects tracks.'
    )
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
        shot: {
          src: shot('screencap/editor'),
          alt: 'A close-up of the ScreenCap timeline: zoom segments above the recording and its camera layout, under a captioned preview.'
        }
      },
      {
        title: 'Effects that match on export',
        lead: 'Backgrounds, cursor styles, auto-zoom, the camera overlay and motion blur render with Metal.',
        detail:
          'What you see in the preview is what you get in the file, frame for frame.'
      },
      {
        title: 'Projects you can keep',
        lead: 'Each recording is a self-contained project with its voiceovers, saved as you go.',
        detail:
          'Export with hardware-accelerated H.264 or HEVC when you’re ready.'
      },
      {
        title: 'Private by design',
        lead: 'Recording, editing and export all happen on your Mac.',
        detail: 'Nothing is uploaded anywhere.',
        shot: themed(
          'screencap/export',
          'The ScreenCap export sheet: format, frame rate, output size and quality.'
        )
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
    studio: themed(
      'studio/screencap',
      'The ScreenCap editor: the canvas and background settings beside a zoomed recording.'
    ),
    social: {
      src: shot('screencap/social'),
      alt: 'The ScreenCap editor window, with a website recording on a gradient.'
    },
    card: {
      src: shot('screencap/card'),
      alt: 'The ScreenCap editor window, with a website recording on a gradient.'
    },
    image: themed(
      'screencap/hero',
      'The ScreenCap editor on a Mac desktop: a website walkthrough on a gradient with a caption, the background palette on the left and zooms on the timeline.'
    )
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
        shot: {
          src: shot('macbox/game'),
          alt: 'A close-up of Red Dead Redemption 2 in MacBox: where to play it, this Mac or a Mac Studio, above the Play button.'
        }
      },
      {
        title: 'Sign in to Steam once',
        lead: 'Sign in with your password or a QR code, inside MacBox.',
        detail:
          'Your library shows up with what’s installed, what’s downloading and what you played last.'
      },
      {
        title: 'Mac versions included',
        lead: 'When a game has a Mac version, such as Cyberpunk 2077, MacBox plays that version.',
        detail:
          'Same sign-in, same Play button, same per-Mac settings. Steam for Mac runs out of sight.'
      },
      {
        title: 'Stream from your other Mac',
        lead: 'Run the game on your most powerful Mac and play it on another one on the same network.',
        detail:
          'A private virtual display, hardware HEVC encoding and Wi-Fi that avoids AirDrop interference keep it smooth. Macs on the same Apple ID pair on their own.',
        shot: themed(
          'macbox/stream',
          'Elden Ring in MacBox, with this Mac and a Mac Studio to play on, next to the streaming settings with a paired Mac Studio.'
        )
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
    studio: themed(
      'studio/macbox',
      'The MacBox library: a grid of games, each ready to play or downloading.'
    ),
    social: {
      src: shot('macbox/social'),
      alt: 'The MacBox window, with Red Dead Redemption 2 ready to play.'
    },
    card: {
      src: shot('macbox/card'),
      alt: 'The MacBox window, with Red Dead Redemption 2 ready to play.'
    },
    image: themed(
      'macbox/hero',
      'The MacBox window on a Mac desktop: a large Play banner for Red Dead Redemption 2 and a row of games on your Macs.'
    )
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
