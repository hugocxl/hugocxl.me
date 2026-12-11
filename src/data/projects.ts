import { AiAssistantVector } from '@hugocxl/vectors/js/ai-assistant'
import { AudioPlaybackVector } from '@hugocxl/vectors/js/audio-playback'
import { ComponentVariantsVector } from '@hugocxl/vectors/js/component-variants'
import { GraphicFeatureVector } from '@hugocxl/vectors/js/graphic-feature'
import { LiveDashboardVector } from '@hugocxl/vectors/js/live-dashboard'
import { MultilingualContentVector } from '@hugocxl/vectors/js/multilingual-content'
import { PhotoGalleryVector } from '@hugocxl/vectors/js/photo-gallery'
import { VersionHistoryVector } from '@hugocxl/vectors/js/version-history'
import type { ImageMetadata } from 'astro'
import snapshotIcon from '../assets/icons/snapshot.png'
import tabIcon from '../assets/icons/tab.png'
import { type Shot, themed } from './products'

export interface Project {
  name: string
  /** Omitted while a project is not public yet. */
  href?: string
  /** One line, for lists on the about page and the landing page. */
  description: string
  /** Two or three lines on what the project is for, for the open source page. */
  goal: string
  /** Apps: the app icon, square. Libraries use `vector` instead. */
  icon?: ImageMetadata
  /** Libraries: an isometric line illustration from @hugocxl/vectors, as SVG markup. */
  vector?: string
  /** Apps: a picture beside the words on the studio page. */
  shot?: Shot
  /** Apps with no picture: the goal in three short claims, beside the description. */
  points?: { title: string; text: string }[]
}

/** Things I run beyond software. Kept to one line: no details here. */
export const MADRID_TECH_VALLEY = {
  name: 'Madrid Tech Valley',
  label: 'Community · Madrid',
  /** Not public yet: no link until it is. */
  href: undefined as string | undefined,
  lead: 'The community in Madrid for tech builders.',
  /** The landing page card: the point in ink, then the detail in muted. */
  headline:
    'Building alone is not the same. Tech builders in Madrid, in one room.',
  detail:
    'A Showroom and a Debate every month, on Saturday mornings, and a beer after.'
}

/** Free Mac apps, with their source on GitHub. */
export const OPEN_APPS: Project[] = [
  {
    name: 'Tab',
    href: 'https://hugocxl.github.io/tab/',
    icon: tabIcon,
    description:
      'A native terminal multiplexer and agent development environment for the Mac.',
    goal: 'Terminals, coding agents, simulators and browsers side by side in one native Mac window. A background server keeps them running when the app closes, and the same tabs follow you to the iPhone and iPad.',
    shot: themed(
      'studio/tab',
      'The Tab window on a Mac desktop, with a coding agent and two terminals side by side, and the same tabs on an iPhone in front of it.'
    )
  },
  {
    name: 'Snapshot',
    href: 'https://snapshot.hugocxl.com/',
    icon: snapshotIcon,
    description:
      'Capture your Mac’s screen with both Command keys and paste the file path into your tools.',
    goal: 'Press both Command keys to capture the screen under the pointer and put its file path on the clipboard. Made to hand a screenshot to a terminal or a coding agent in one gesture, with no account and no uploads.',
    points: [
      {
        title: 'Both Command keys',
        text: 'Press them together to capture the screen under the pointer.'
      },
      {
        title: 'The path on the clipboard',
        text: 'Paste it into a terminal or a coding agent, in one gesture.'
      },
      { title: 'Nothing to sign up for', text: 'No account and no uploads.' }
    ]
  }
]

/** Libraries and misc: the Swift package behind my Mac apps, the @hugocxl stack, then web
 * libraries and tools. */
export const LIBRARIES: Project[] = [
  {
    name: 'AgentKit',
    vector: AiAssistantVector,
    href: 'https://hugocxl.github.io/agentkit/',
    description:
      'Native AI conversations for Mac apps, on the local Claude Code and Codex CLIs.',
    goal: 'A full AI conversation inside any Mac app, run by the Claude Code or Codex CLI already on the Mac. Taken out of Tab so Filmatte and SuperRoutine share the same agent, drawn natively with no web view.'
  },
  {
    name: 'Icons',
    vector: ComponentVariantsVector,
    href: 'https://github.com/hugocxl/icons',
    description: '2,462 rounded icons in Duotone, Solid and Stroke.',
    goal: '2,462 rounded icons in Duotone, Solid and Stroke, for the web, React, React Native and Swift. One family, so every button and menu across my projects looks the same.'
  },
  {
    name: 'Vectors',
    vector: GraphicFeatureVector,
    href: 'https://github.com/hugocxl/vectors',
    description: '2,000 isometric line illustrations.',
    goal: '2,000 isometric line illustrations for heroes, feature sections, empty states and docs. Each one takes the color of the text around it, in light and dark, on the web and in Swift.'
  },
  {
    name: 'Sounds',
    vector: AudioPlaybackVector,
    href: 'https://github.com/hugocxl/sounds',
    description: 'Tactile interface sounds and haptics for the web.',
    goal: '55 recorded button, keyboard and switch sounds for the web and Apple platforms, built on Josh W. Comeau’s Button Sounds. Each has several samples, so repeated presses never sound the same.'
  },
  {
    name: 'Terai',
    vector: MultilingualContentVector,
    href: 'https://github.com/terai-labs/terai',
    description: 'Localization for TypeScript codebases.',
    goal: 'An internationalization framework for TypeScript apps, built for the open-source community. Localization that fits the frameworks you already use, with the developer experience first.'
  },
  {
    name: 'React to Image',
    vector: PhotoGalleryVector,
    href: 'https://github.com/hugocxl/react-to-image',
    description: 'Hooks that turn React components into images.',
    goal: 'Hooks that turn React components into images. Written in TypeScript with no dependencies, and under 1 kB gzipped.'
  },
  {
    name: 'React ECharts',
    vector: LiveDashboardVector,
    href: 'https://hugocxl.github.io/react-echarts/',
    description: 'Apache ECharts for React.',
    goal: 'Apache ECharts as React components, so the full charting library fits the way a React app is written.'
  },
  {
    name: 'Git File Timeline',
    vector: VersionHistoryVector,
    href: 'https://github.com/hugocxl/git-file-timeline',
    description:
      'A VS Code extension to browse the history of any file as a timeline.',
    goal: 'A VS Code extension that shows the history of any file in a git repository as a timeline. See how a file changed, commit by commit, without leaving the editor.'
  }
]
