export interface Project {
  name: string
  /** Omitted while a project is not public yet. */
  href?: string
  description: string
}

export interface ProjectGroup {
  id: string
  title: string
  /** The point, in ink. */
  lead: string
  /** The detail that follows it, in muted. */
  detail?: string
  columns: 2 | 3
  projects: Project[]
}

/** What I build, grouped by kind. Private projects have no link until they ship. */
export const PROJECT_GROUPS: ProjectGroup[] = [
  {
    id: 'projects',
    title: 'Apps for the Mac and the people building on it',
    lead: 'Native apps written in Swift, most of them for developers.',
    detail: 'The ones without a link are not public yet.',
    columns: 2,
    projects: [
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
        name: 'Filmatte',
        description:
          'A native video editor for the Mac with an AI agent built in: a multitrack timeline, camera LUTs, captions and a render queue.'
      },
      {
        name: 'Agentkit',
        href: 'https://hugocxl.github.io/agentkit/',
        description:
          'Native AI conversations for Mac apps: a Swift conversation UI and runtime for the local Claude Code and Codex CLIs.'
      },
      {
        name: 'Superroutine',
        description:
          'Your calendar, reminders, tasks, habits and moods in one daily list.'
      },
      {
        name: 'Screen Director',
        description:
          'Screen recording for the Mac that stays on your machine, with webcam, cursor and keyboard tracking and Metal effects.'
      },
      {
        name: 'Macbox',
        description:
          'Play Windows Steam games on Apple silicon, or stream them from another Mac on your network.'
      },
      {
        name: 'Madrid Tech Valley',
        description:
          'A private community in central Madrid for founders and engineers building with AI.'
      }
    ]
  },
  {
    id: 'stack',
    title: 'The @hugocxl stack',
    lead: 'Libraries that work as one, behind every project I build.',
    columns: 3,
    projects: [
      {
        name: '@hugocxl/design',
        href: 'https://github.com/hugocxl/design',
        description:
          'The look of my sites: the system font, ink greys and one accent, light and dark.'
      },
      {
        name: '@hugocxl/icons',
        href: 'https://hugocxl.github.io/stack/icons/',
        description: '2,233 rounded icons in Duotone, Solid and Stroke.'
      },
      {
        name: '@hugocxl/vectors',
        href: 'https://hugocxl.github.io/stack/vectors/',
        description: '2,000 isometric line illustrations.'
      },
      {
        name: '@hugocxl/sounds',
        href: 'https://hugocxl.github.io/stack/sounds/',
        description: 'Tactile interface sounds and haptics for the web.'
      },
      {
        name: '@hugocxl/ai',
        href: 'https://hugocxl.github.io/stack/',
        description:
          'Sets up any project so every AI agent uses the stack the same way.'
      }
    ]
  },
  {
    id: 'open-source',
    title: 'Libraries and experiments',
    lead: 'Older work, shared in the open.',
    detail:
      'Libraries, starters, themes and notes from the years before the stack.',
    columns: 3,
    projects: [
      {
        name: 'Git File Timeline',
        href: 'https://github.com/hugocxl/git-file-timeline',
        description:
          'A VS Code extension to browse the history of any file as a timeline.'
      },
      {
        name: 'Terai',
        href: 'https://github.com/terai-labs/terai',
        description: 'Localization for TypeScript codebases.'
      },
      {
        name: 'React to Image',
        href: 'https://github.com/hugocxl/react-to-image',
        description: 'Hooks that turn React components into images.'
      },
      {
        name: 'React ECharts',
        href: 'https://hugocxl.github.io/react-echarts/',
        description: 'Apache ECharts for React.'
      },
      {
        name: 'JSX Table',
        href: 'https://github.com/hugocxl/jsx-table',
        description: 'An unopinionated table for React.'
      },
      {
        name: 'TypeScript Library Starter',
        href: 'https://github.com/hugocxl/typescript-library-starter',
        description: 'A template for TypeScript libraries.'
      },
      {
        name: 'Software Design Essentials',
        href: 'https://github.com/hugocxl/software-design-essentials',
        description: 'Notes on the essentials of software design.'
      },
      {
        name: 'Serika',
        href: 'https://github.com/hugocxl/serika',
        description: 'A theme for VS Code.'
      },
      {
        name: 'Haramosh',
        href: 'https://github.com/hugocxl/haramosh',
        description: 'Another theme for VS Code.'
      },
      {
        name: '2043',
        href: 'https://hugocxl.github.io/2043/',
        description: 'An interactive 3D adventure built on canvas.'
      },
      {
        name: 'dotfiles',
        href: 'https://github.com/hugocxl/dotfiles',
        description: 'How I set up my Mac.'
      },
      {
        name: 'hugocxl.me',
        href: 'https://github.com/hugocxl/hugocxl.me',
        description: 'This site, built with Astro and @hugocxl/design.'
      }
    ]
  }
]
