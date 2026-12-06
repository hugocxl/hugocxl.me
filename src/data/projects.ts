export interface Project {
  name: string
  /** Omitted while a project is not public yet. */
  href?: string
  description: string
}

/** Things I run beyond software. Kept to one line: no details here. */
export const MADRID_TECH_VALLEY = {
  name: 'Madrid Tech Valley',
  label: 'Community · Madrid',
  /** Not public yet: no link until it is. */
  href: undefined as string | undefined,
  lead: 'A private community of founders and engineers building with AI.'
}

/** The @hugocxl stack: the libraries behind every project I build. */
export const STACK: Project[] = [
  {
    name: '@hugocxl/design',
    href: 'https://github.com/hugocxl/design',
    description:
      'The look of my sites: the system font, neutral greys and one blue accent, dark only.'
  },
  {
    name: '@hugocxl/icons',
    href: 'https://github.com/hugocxl/icons',
    description: '2,462 rounded icons in Duotone, Solid and Stroke.'
  },
  {
    name: '@hugocxl/vectors',
    href: 'https://github.com/hugocxl/vectors',
    description: '2,000 isometric line illustrations.'
  },
  {
    name: '@hugocxl/sounds',
    href: 'https://github.com/hugocxl/sounds',
    description: 'Tactile interface sounds and haptics for the web.'
  },
  {
    name: '@hugocxl/ai',
    href: 'https://github.com/hugocxl/ai',
    description:
      'Sets up any project so every AI agent uses the stack the same way.'
  }
]

/** Older work from the years before the stack, listed by name only. */
export const OLDER_WORK: Project[] = [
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
    name: 'hugocxl.com',
    href: 'https://github.com/hugocxl/hugocxl.me',
    description: 'This site, built with Astro and @hugocxl/design.'
  }
]
