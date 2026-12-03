import type { ImageMetadata } from 'astro'
import superroutineImage from '../assets/superroutine.png'
import tabImage from '../assets/tab.png'

export interface Product {
  id: string
  name: string
  /** One line for tiles. */
  summary: string
  /** The benefit, as the section heading. */
  headline: string
  /** What it is, in ink. */
  lead: string
  /** The detail that follows, in muted. */
  detail: string
  highlights: string[]
  /** Platforms and requirements, as a label. */
  platform: string
  /** Said plainly when the app is not finished. */
  status?: string
  href?: string
  image?: { src: ImageMetadata; alt: string; caption: string }
}

/** Apps in the subscription. Claims come from each app's README; keep them in step. */
export const PAID_APPS: Product[] = [
  {
    id: 'filmatte',
    name: 'Filmatte',
    summary: 'A video editor for the Mac with an AI agent built in.',
    headline:
      'Filmatte edits video with an AI agent that uses the same tools you do.',
    lead: 'A native video editor for the Mac with a multitrack timeline, camera LUTs, captions and a render queue.',
    detail:
      'The built-in agent runs on your installed Claude Code or Codex and can read, edit, lay out and export the project like you can, committing each change as one undo step.',
    highlights: [
      'Editable motion graphics: text, shapes, lower thirds, chapter cards and charts.',
      'Original media is never modified.',
      'Queue several exports at once: 4K, Shorts, Reels and ProRes.'
    ],
    platform: 'Mac · macOS 27 · Apple silicon'
  },
  {
    id: 'macbox',
    name: 'Macbox',
    summary:
      'Play Windows Steam games on Apple silicon, or stream them from another Mac.',
    headline:
      'Macbox plays your Windows Steam games on a Mac, or streams them from another one.',
    lead: 'Open Macbox, click Play and the game starts.',
    detail:
      'It sets up Wine, Rosetta 2, D3DMetal, Steam and publisher launchers for you, and tunes graphics for each Mac.',
    highlights: [
      'Each game gets its own isolated setup, and Steam sign-in happens inside Macbox.',
      'Games with a Mac version play that version, from the same Play button.',
      'Stream from another Mac on your network with hardware HEVC encoding.'
    ],
    platform: 'Mac · Apple silicon'
  },
  {
    id: 'screen-director',
    name: 'Screen Director',
    summary:
      'Screen recording with webcam, cursor tracking and Metal effects, kept on your Mac.',
    headline:
      'Screen Director records your screen and keeps every frame on your Mac.',
    lead: 'Record a display, a window or an area with system audio, microphone, webcam and cursor and keyboard tracking.',
    detail:
      'Then add backgrounds, auto-zoom, cursor styles and motion blur with Metal effects that look the same in preview and export.',
    highlights: [
      'Projects are self-contained bundles with voiceovers and autosave.',
      'Hardware-accelerated H.264 and HEVC export.',
      'Nothing is uploaded anywhere.'
    ],
    platform: 'Mac · macOS 26 · Apple silicon'
  },
  {
    id: 'superroutine',
    name: 'Superroutine',
    summary:
      'Your calendar, reminders, tasks, habits and moods in one daily list.',
    headline: 'Superroutine puts your whole day in one list.',
    lead: 'Calendar events, reminders and tasks in a single checklist, next to your habits and mood.',
    detail:
      'Unfinished tasks roll over to tomorrow, and insights show your streaks and completion by week, month or year.',
    highlights: [
      'A Home dashboard you arrange yourself.',
      'Syncs through your own iCloud.',
      'Reads the Calendar and Reminders you already use.'
    ],
    platform: 'iPhone · iOS 26',
    status: 'In beta on TestFlight.',
    image: {
      src: superroutineImage,
      alt: 'Three iPhones showing Superroutine: a month calendar, the day’s checklist and weekly insights.',
      caption: 'Fig. 01 / Superroutine on iPhone'
    }
  }
]

export interface FreeApp {
  name: string
  href: string
  description: string
}

export const FREE_APPS: FreeApp[] = [
  {
    name: 'Tab',
    href: 'https://hugocxl.github.io/tab/',
    description:
      'A native terminal multiplexer and agent development environment for the Mac.'
  },
  {
    name: 'Quickshot',
    href: 'https://hugocxl.github.io/quickshot/',
    description:
      'Capture your Mac’s screen with both Command keys and paste the file path into your tools.'
  },
  {
    name: 'Agentkit',
    href: 'https://hugocxl.github.io/agentkit/',
    description:
      'Native AI conversations for Mac apps, on the local Claude Code and Codex CLIs.'
  }
]

export const TAB_FIGURE = {
  src: tabImage,
  alt: 'The Tab window with terminals and an agent side by side.',
  caption: 'Fig. 02 / Tab, free and open source'
}
