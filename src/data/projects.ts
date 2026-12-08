import type { ImageMetadata } from 'astro'
import game2043Icon from '../assets/icons/oss/2043.svg'
import agentkitIcon from '../assets/icons/oss/agentkit.svg'
import aiIcon from '../assets/icons/oss/ai.svg'
import designIcon from '../assets/icons/oss/design.svg'
import dotfilesIcon from '../assets/icons/oss/dotfiles.svg'
import gitFileTimelineIcon from '../assets/icons/oss/git-file-timeline.png'
import haramoshIcon from '../assets/icons/oss/haramosh.png'
import siteIcon from '../assets/icons/oss/hugocxl-me.png'
import iconsIcon from '../assets/icons/oss/icons.svg'
import jsxTableIcon from '../assets/icons/oss/jsx-table.svg'
import reactEchartsIcon from '../assets/icons/oss/react-echarts.svg'
import reactToImageIcon from '../assets/icons/oss/react-to-image.svg'
import serikaIcon from '../assets/icons/oss/serika.png'
import designEssentialsIcon from '../assets/icons/oss/software-design-essentials.svg'
import soundsIcon from '../assets/icons/oss/sounds.svg'
import subscriptionkitIcon from '../assets/icons/oss/subscriptionkit.svg'
import swiftkitIcon from '../assets/icons/oss/swiftkit.svg'
import teraiIcon from '../assets/icons/oss/terai.svg'
import libraryStarterIcon from '../assets/icons/oss/typescript-library-starter.svg'
import vectorsIcon from '../assets/icons/oss/vectors.svg'
import workflowsIcon from '../assets/icons/oss/workflows.svg'
import snapshotIcon from '../assets/icons/snapshot.png'
import tabIcon from '../assets/icons/tab.png'

export interface Project {
  name: string
  /** Omitted while a project is not public yet. */
  href?: string
  /** One line, for lists on the about page and the landing page. */
  description: string
  /** Two or three lines on what the project is for, for the open source page. */
  goal: string
  /** Square, shown beside the project. Projects without an icon of their own use a dark tile
   * with a @hugocxl/icons Stroke glyph, in src/assets/icons/oss/. */
  icon: ImageMetadata
}

/** Things I run beyond software. Kept to one line: no details here. */
export const MADRID_TECH_VALLEY = {
  name: 'Madrid Tech Valley',
  label: 'Community · Madrid',
  /** Not public yet: no link until it is. */
  href: undefined as string | undefined,
  lead: 'A private community of founders and engineers building with AI.',
  /** The landing page card: the point in ink, then the detail in muted. */
  headline:
    'The engineers, designers and founders building in Madrid, in one room.',
  detail:
    'Every month on a Saturday morning, you show what you’ve built and commit to what’s next.'
}

/** Free Mac apps with their source on GitHub. */
export const OPEN_APPS: Project[] = [
  {
    name: 'Tab',
    href: 'https://hugocxl.github.io/tab/',
    icon: tabIcon,
    description:
      'A native terminal multiplexer and agent development environment for the Mac.',
    goal: 'Terminals, coding agents, simulators and browsers side by side in one native Mac window. A background server keeps them running when the app closes, and the same tabs follow you to the iPhone and iPad.'
  },
  {
    name: 'Snapshot',
    href: 'https://snapshot.hugocxl.com/',
    icon: snapshotIcon,
    description:
      'Capture your Mac’s screen with both Command keys and paste the file path into your tools.',
    goal: 'Press both Command keys to capture the screen under the pointer and put its file path on the clipboard. Made to hand a screenshot to a terminal or a coding agent in one gesture, with no account and no uploads.'
  }
]

/** Swift packages behind my Mac and iPhone apps. */
export const SWIFT_PACKAGES: Project[] = [
  {
    name: 'Agentkit',
    href: 'https://hugocxl.github.io/agentkit/',
    icon: agentkitIcon,
    description:
      'Native AI conversations for Mac apps, on the local Claude Code and Codex CLIs.',
    goal: 'A full AI conversation inside any Mac app, run by the Claude Code or Codex CLI already on the Mac. Taken out of Tab so Filmatte and Superroutine share the same agent, drawn natively with no web view.'
  },
  {
    name: 'Swiftkit',
    href: 'https://github.com/hugocxl/swiftkit',
    icon: swiftkitIcon,
    description:
      'SwiftUI components for the sidebars and inspectors of Mac and iPhone apps.',
    goal: 'The sidebars, inspectors and controls of my Mac and iPhone apps in one package. Stock SwiftUI with no dependencies, so every app shares the same type, spacing and controls.'
  },
  {
    name: 'Subscriptionkit',
    href: 'https://github.com/hugocxl/subscriptionkit',
    icon: subscriptionkitIcon,
    description: 'Sign-in, subscription and downloads for my apps.',
    goal: 'Sign in with Apple, a subscription check that works offline, App Store purchases on iOS and downloads of the newest release. Every app connects to the one subscription with a few lines.'
  }
]

/** The @hugocxl stack: the libraries behind every project I build. */
export const STACK: Project[] = [
  {
    name: '@hugocxl/design',
    href: 'https://github.com/hugocxl/design',
    icon: designIcon,
    description:
      'The look of my sites: the system font, neutral greys and one blue accent, dark only.',
    goal: 'The look of my sites and product pages in one small stylesheet: the system font, neutral greys, pill buttons, rounded panels and one accent. Plain CSS classes and tokens, with a Tailwind theme and React components.'
  },
  {
    name: '@hugocxl/icons',
    href: 'https://github.com/hugocxl/icons',
    icon: iconsIcon,
    description: '2,462 rounded icons in Duotone, Solid and Stroke.',
    goal: '2,462 rounded icons in Duotone, Solid and Stroke, for the web, React, React Native and Swift. One family, so every button and menu across my projects looks the same.'
  },
  {
    name: '@hugocxl/vectors',
    href: 'https://github.com/hugocxl/vectors',
    icon: vectorsIcon,
    description: '2,000 isometric line illustrations.',
    goal: '2,000 isometric line illustrations for heroes, feature sections, empty states and docs. Each one takes the color of the text around it, in light and dark, on the web and in Swift.'
  },
  {
    name: '@hugocxl/sounds',
    href: 'https://github.com/hugocxl/sounds',
    icon: soundsIcon,
    description: 'Tactile interface sounds and haptics for the web.',
    goal: '55 recorded button, keyboard and switch sounds for the web and Apple platforms, built on Josh W. Comeau’s Button Sounds. Each has several samples, so repeated presses never sound the same.'
  },
  {
    name: '@hugocxl/ai',
    /** Private repository: no link until it is public. */
    icon: aiIcon,
    description:
      'Sets up any project so every AI agent uses the stack the same way.',
    goal: 'The instructions that teach AI agents to use the four libraries together. Whichever agent I work with and whichever project I start, the result follows the same rules.'
  }
]

/** How my repositories are built and released. */
export const TOOLING: Project[] = [
  {
    name: 'Workflows',
    href: 'https://github.com/hugocxl/workflows',
    icon: workflowsIcon,
    description:
      'Shared GitHub Actions workflows, git hooks and release scripts for my repositories.',
    goal: 'Shared GitHub Actions workflows, git hooks and release scripts for my repositories. Every project runs the same checks, and a Mac app is signed, notarized and released from a push.'
  }
]

/** Older work from the years before the stack. */
export const OLDER_WORK: Project[] = [
  {
    name: 'Git File Timeline',
    href: 'https://github.com/hugocxl/git-file-timeline',
    icon: gitFileTimelineIcon,
    description:
      'A VS Code extension to browse the history of any file as a timeline.',
    goal: 'A VS Code extension that shows the history of any file in a git repository as a timeline. See how a file changed, commit by commit, without leaving the editor.'
  },
  {
    name: 'Terai',
    href: 'https://github.com/terai-labs/terai',
    icon: teraiIcon,
    description: 'Localization for TypeScript codebases.',
    goal: 'An internationalization framework for TypeScript apps, built for the open-source community. Localization that fits the frameworks you already use, with the developer experience first.'
  },
  {
    name: 'React to Image',
    href: 'https://github.com/hugocxl/react-to-image',
    icon: reactToImageIcon,
    description: 'Hooks that turn React components into images.',
    goal: 'Hooks that turn React components into images. Written in TypeScript with no dependencies, and under 1 kB gzipped.'
  },
  {
    name: 'React ECharts',
    href: 'https://hugocxl.github.io/react-echarts/',
    icon: reactEchartsIcon,
    description: 'Apache ECharts for React.',
    goal: 'Apache ECharts as React components, so the full charting library fits the way a React app is written.'
  },
  {
    name: 'JSX Table',
    href: 'https://github.com/hugocxl/jsx-table',
    icon: jsxTableIcon,
    description: 'An unopinionated table for React.',
    goal: 'A headless table for React in 6.4 kB with no dependencies. Bring your own UI; it handles the state, a controllable API and virtualization for long lists.'
  },
  {
    name: 'TypeScript Library Starter',
    href: 'https://github.com/hugocxl/typescript-library-starter',
    icon: libraryStarterIcon,
    description: 'A template for TypeScript libraries.',
    goal: 'A template for TypeScript libraries, so a new package starts organized, with its build and tooling in place and room to grow.'
  },
  {
    name: 'Software Design Essentials',
    href: 'https://github.com/hugocxl/software-design-essentials',
    icon: designEssentialsIcon,
    description: 'Notes on the essentials of software design.',
    goal: 'My notes on the essentials of software design: clean code, programming paradigms, design principles and design patterns, in one place to come back to.'
  },
  {
    name: 'Serika',
    href: 'https://github.com/hugocxl/serika',
    icon: serikaIcon,
    description: 'A theme for VS Code.',
    goal: 'A calm color theme for VS Code in greys and one yellow, made for long days in the editor.'
  },
  {
    name: 'Haramosh',
    href: 'https://github.com/hugocxl/haramosh',
    icon: haramoshIcon,
    description: 'Another theme for VS Code.',
    goal: 'A second color theme for VS Code, named after a peak in the Karakoram.'
  },
  {
    name: '2043',
    href: 'https://hugocxl.github.io/2043/',
    icon: game2043Icon,
    description: 'An interactive 3D adventure built on canvas.',
    goal: 'An interactive 3D adventure drawn on plain canvas, with no game engine. An early project to learn how a game draws, moves and answers to input.'
  },
  {
    name: 'dotfiles',
    href: 'https://github.com/hugocxl/dotfiles',
    icon: dotfilesIcon,
    description: 'How I set up my Mac.',
    goal: 'My macOS setup. One command turns a fresh Mac into a ready-to-work machine, and the same command keeps an existing one in sync.'
  },
  {
    name: 'hugocxl.com',
    href: 'https://github.com/hugocxl/hugocxl.me',
    icon: siteIcon,
    description: 'This site, built with Astro and @hugocxl/design.',
    goal: 'This site, built with Astro and @hugocxl/design. My apps, my open source and the subscription behind them, in one place.'
  }
]
