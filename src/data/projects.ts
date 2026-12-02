export interface Project {
  name: string
  href: string
  description: string
}

export interface ProjectGroup {
  id: string
  title: string
  intro?: string
  projects: Project[]
}

/** Every public project on github.com/hugocxl, grouped by kind. */
export const PROJECT_GROUPS: ProjectGroup[] = [
  {
    id: 'stack',
    title: 'The @hugocxl stack',
    intro:
      'Four libraries, designed to work as one, behind every project I build.',
    projects: [
      {
        name: '@hugocxl/design-system',
        href: 'https://hugocxl.github.io/stack/design-system/',
        description:
          'My personal design system, the signature across every project: the type, color and space they live in.'
      },
      {
        name: '@hugocxl/icons',
        href: 'https://hugocxl.github.io/stack/icons/',
        description:
          '2,233 rounded icons in Duotone, Solid and Stroke that label what people can do.'
      },
      {
        name: '@hugocxl/vectors',
        href: 'https://hugocxl.github.io/stack/vectors/',
        description:
          '2,000 isometric line illustrations that show what you mean.'
      },
      {
        name: '@hugocxl/sounds',
        href: 'https://hugocxl.github.io/stack/sounds/',
        description:
          'Tactile interface sounds and haptics that make every press feel real.'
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
    id: 'apps',
    title: 'Apps and developer tools',
    projects: [
      {
        name: 'Tab',
        href: 'https://hugocxl.github.io/tab/',
        description:
          'A fully native terminal multiplexer and agent development environment for the Mac.'
      },
      {
        name: 'AgentKit',
        href: 'https://hugocxl.github.io/agentkit/',
        description:
          'Native AI conversations for macOS apps: a Swift conversation UI and runtime for local Claude Code and Codex CLIs.'
      },
      {
        name: 'Quickshot',
        href: 'https://hugocxl.github.io/quickshot/',
        description:
          'Capture your Mac’s screen with both Command keys and paste the file path into your tools.'
      },
      {
        name: 'Git File Timeline',
        href: 'https://github.com/hugocxl/git-file-timeline',
        description:
          'A VS Code extension to browse the history of any file in a git repository as a timeline.'
      }
    ]
  },
  {
    id: 'libraries',
    title: 'Libraries',
    projects: [
      {
        name: 'Terai',
        href: 'https://github.com/terai-labs/terai',
        description: 'Modern localization for TypeScript codebases.'
      },
      {
        name: 'React to Image',
        href: 'https://github.com/hugocxl/react-to-image',
        description: 'Hooks for converting your React components to images.'
      },
      {
        name: 'React ECharts',
        href: 'https://hugocxl.github.io/react-echarts/',
        description: 'Apache ECharts for React.'
      },
      {
        name: 'JSX Table',
        href: 'https://github.com/hugocxl/jsx-table',
        description: 'A simple, flexible and unopinionated table for React.'
      },
      {
        name: 'TypeScript Library Starter',
        href: 'https://github.com/hugocxl/typescript-library-starter',
        description: 'A template for crafting TypeScript libraries.'
      }
    ]
  },
  {
    id: 'more',
    title: 'Themes, notes and experiments',
    projects: [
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
        description: 'A theme for VS Code.'
      },
      {
        name: 'dotfiles',
        href: 'https://github.com/hugocxl/dotfiles',
        description: 'How I personalize my system.'
      },
      {
        name: '2043',
        href: 'https://hugocxl.github.io/2043/',
        description: 'An interactive 3D adventure built on canvas.'
      },
      {
        name: 'hugocxl.me',
        href: 'https://github.com/hugocxl/hugocxl.me',
        description: 'This site, built with Astro and the @hugocxl stack.'
      }
    ]
  }
]
