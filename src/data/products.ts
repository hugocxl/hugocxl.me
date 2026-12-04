import type { ImageMetadata } from 'astro'
import filmatteImage from '../assets/apps/filmatte.png'
import filmatteSecond from '../assets/apps/filmatte-2.png'
import macboxImage from '../assets/apps/macbox.png'
import macboxSecond from '../assets/apps/macbox-2.png'
import screencapImage from '../assets/apps/screencap.png'
import superroutineImage from '../assets/apps/superroutine.png'
import superroutineSecond from '../assets/apps/superroutine-2.png'
import tabImage from '../assets/apps/tab.png'
import filmatteIcon from '../assets/icons/filmatte.png'
import macboxIcon from '../assets/icons/macbox.png'
import screencapIcon from '../assets/icons/screencap.png'
import snapshotIcon from '../assets/icons/snapshot.png'
import superroutineIcon from '../assets/icons/superroutine.png'
import tabIcon from '../assets/icons/tab.png'

export interface ProductSection {
  /** States a benefit. */
  title: string
  lead: string
  detail?: string
}

export interface Product {
  id: string
  name: string
  /** Where the product page is served. */
  domain: string
  /** One line for tiles. */
  summary: string
  /** The benefit, as the section heading on the home page. */
  headline: string
  /** The product page hero: plain words, then the accent phrase. */
  hero: { text: string; accent: string }
  /** What it is, in ink. */
  lead: string
  /** The detail that follows, in muted. */
  detail: string
  highlights: string[]
  /** Product page sections, 4 to 6. */
  sections: ProductSection[]
  /** Platforms and requirements, as a label. */
  platform: string
  /** Said plainly when the app is not finished. */
  status?: string
  /** iOS apps come from the App Store, not a download. */
  appStore?: boolean
  image?: { src: ImageMetadata; alt: string; caption: string }
  /** More real screenshots for the product page, after `image`. */
  gallery?: { src: ImageMetadata; alt: string }[]
  /** The app icon, 512 px PNG rendered from the app's design/icon/AppIcon.svg, in src/assets/icons/. */
  icon?: ImageMetadata
  /** Answers to common questions, shown as the support section of the product page. */
  faq?: { question: string; answer: string }[]
}

/** Apps in the subscription. Claims come from each app's README; keep them in step. */
export const PAID_APPS: Product[] = [
  {
    id: 'filmatte',
    icon: filmatteIcon,
    name: 'Filmatte',
    domain: 'filmatte.hugocxl.com',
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
      'Editable motion graphics: text, shapes, lower thirds, chapter cards and charts.',
      'Original media is never modified.',
      'Queue several exports at once: 4K, Shorts, Reels and ProRes.'
    ],
    sections: [
      {
        title: 'The agent has the same tools you do',
        lead: 'Ask for a rough cut, captions or a lower third, and the agent works in your project with the editor’s own read, edit, analysis, layout and export tools.',
        detail:
          'It runs on the Claude Code or Codex CLI you already have installed. Every change it makes lands as one undo step, and rendered reviews are staged for you to check first.'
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
        detail: 'Original media is never modified.'
      }
    ],
    platform: 'Mac · macOS 27 · Apple silicon',
    gallery: [
      {
        src: filmatteSecond,
        alt: 'A vertical Filmatte project with captions word by word, text, two filter tracks and caption looks in the inspector.'
      }
    ],
    image: {
      src: filmatteImage,
      alt: 'The Filmatte window: a media list on the left, a preview and a multitrack timeline in the middle, and the project inspector on the right.',
      caption: 'Fig. 01 / Filmatte on macOS'
    }
  },
  {
    id: 'macbox',
    icon: macboxIcon,
    name: 'MacBox',
    domain: 'macbox.hugocxl.com',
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
      'Each game gets its own isolated setup, and Steam sign-in happens inside MacBox.',
      'Games with a Mac version play that version, from the same Play button.',
      'Stream from another Mac on your network with hardware HEVC encoding.'
    ],
    sections: [
      {
        title: 'Nothing to configure',
        lead: 'MacBox handles Wine, Rosetta 2, Apple’s D3DMetal, Steam and publisher launchers.',
        detail:
          'Each game gets its own isolated setup, and graphics settings are tuned for the Mac it runs on.'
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
          'A private virtual display, hardware HEVC encoding and Wi-Fi that avoids AirDrop interference keep it smooth. Macs on the same Apple ID pair on their own.'
      }
    ],
    platform: 'Mac · Apple silicon',
    gallery: [
      {
        src: macboxSecond,
        alt: 'The MacBox library: every game in a grid, with filters for installed, Steam library, Mac native and free games.'
      }
    ],
    image: {
      src: macboxImage,
      alt: 'The MacBox home screen: a large Play banner for the last game played and rows of games installed on your Macs and in your Steam library.',
      caption: 'Fig. 01 / MacBox on macOS'
    }
  },
  {
    id: 'screencap',
    icon: screencapIcon,
    name: 'Screencap',
    domain: 'screencap.hugocxl.com',
    summary:
      'Screen recording with webcam, cursor tracking and Metal effects, kept on your Mac.',
    headline:
      'Screencap records your screen and keeps every frame on your Mac.',
    hero: {
      text: 'Screen recordings that look produced,',
      accent: 'and never leave your Mac.'
    },
    lead: 'Record a display, a window or an area with system audio, microphone, webcam and cursor and keyboard tracking.',
    detail:
      'Then add backgrounds, auto-zoom, cursor styles and motion blur with Metal effects that look the same in preview and export.',
    highlights: [
      'Projects are self-contained bundles with voiceovers and autosave.',
      'Hardware-accelerated H.264 and HEVC export.',
      'Nothing is uploaded anywhere.'
    ],
    sections: [
      {
        title: 'Capture everything at once',
        lead: 'A display, a window or an area, with system audio, your microphone and a webcam overlay.',
        detail:
          'Cursor and keyboard input are tracked too, so the edit can follow what you did.'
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
        detail: 'Nothing is uploaded anywhere.'
      }
    ],
    platform: 'Mac · macOS 26 · Apple silicon',
    image: {
      src: screencapImage,
      alt: 'The Screencap welcome window on an orange backdrop.',
      caption: 'Fig. 01 / Screencap on macOS'
    }
  },
  {
    id: 'superroutine',
    icon: superroutineIcon,
    name: 'Superroutine',
    domain: 'superroutine.hugocxl.com',
    summary:
      'Your calendar, reminders, tasks, habits and moods in one daily list.',
    headline: 'Superroutine puts your whole day in one list.',
    hero: {
      text: 'Your calendar, reminders and tasks,',
      accent: 'in one calm daily list.'
    },
    lead: 'Calendar events, reminders and tasks in a single checklist, next to your habits and mood.',
    detail:
      'Unfinished tasks roll over to tomorrow, and insights show your streaks and completion by week, month or year.',
    highlights: [
      'A Home dashboard you arrange yourself.',
      'Syncs through your own iCloud.',
      'Reads the Calendar and Reminders you already use.'
    ],
    sections: [
      {
        title: 'One list for today',
        lead: 'Events, reminders and tasks sit in one checklist, grouped into morning, afternoon and evening.',
        detail: 'Unfinished tasks roll over to tomorrow, so nothing slips.'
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
        lead: 'Superroutine reads the Calendar and Reminders you already use and syncs through your own iCloud.',
        detail: 'Arrange the Home dashboard the way you like it.'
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
          'Superroutine reads Apple Calendar and Apple Reminders. The first time you open it, you’re asked to grant access; after that your events and reminders appear in your list next to your tasks and habits. You can change this any time in Settings > Privacy & Security > Calendars and Reminders. If you use Google Calendar, add it to Apple Calendar first.'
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
          'First check that Superroutine has permission in Settings > Privacy & Security > Calendars. If it does, force-close and reopen the app, and make sure the events exist in Apple Calendar and not only in a third-party app. If they still don’t appear, email me with your device model and iOS version.'
      },
      {
        question: 'Is my data secure?',
        answer:
          'Your tasks, habits and moods stay on your device and sync through your own iCloud. Calendar and Reminders are read through Apple’s APIs and only with the access you grant. I don’t sell or share your data. The privacy page has the details.'
      },
      {
        question: 'How do I cancel or manage my subscription?',
        answer:
          'Superroutine comes with the hugocxl.com subscription. If you bought it on the website, cancel on your subscription page. If you bought it in the App Store, go to Settings > your name > Subscriptions. You keep access until the end of the period you paid for.'
      },
      {
        question: 'Does Superroutine drain my battery?',
        answer:
          'It’s built to be light and uses Apple’s background refresh to stay in step with Calendar and Reminders. If you see unusual use, check Settings > Battery and write to me.'
      },
      {
        question: 'Can I export or back up my data?',
        answer:
          'Tasks and habits you create live on your device and in your iCloud device backup. Calendar events and reminders live in Apple’s apps and sync through iCloud. More export options may come later.'
      }
    ],
    platform: 'iPhone · iOS 26',
    gallery: [
      {
        src: superroutineSecond,
        alt: 'Superroutine on three iPhones: the Plan view with goals, the Do view with the daily score and habits, and the Review view with the week’s completion.'
      }
    ],
    status: 'Coming to the App Store.',
    appStore: true,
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
