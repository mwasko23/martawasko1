export interface Episode {
  slug: string
  episodeNumber: number
  title: string
  subtitle: string
  description: string
  youtubeId: string
  status: 'live' | 'coming-soon'
  topics: string[]
}

export const episodes: Episode[] = [
  {
    slug: 'why-your-world-is-different',
    episodeNumber: 0,
    title: 'Why Your World Is Different',
    subtitle: 'The landscape has changed. Let\'s map it together.',
    description: 'Most AI tutorials assume you can install anything, connect anything, and ship data anywhere. That\'s not real life behind a firewall. This series is. In this Episode 0, I explain why I\'m making AI for Knowledge Workers Behind the Firewall—and what you\'ll be able to build by the end of the series: a real automation that works in restricted environments.',
    youtubeId: 'yngjDaVlaHY',
    status: 'live',
    topics: ['AI', 'Systems Thinking', 'Change'],
  },
  {
    slug: 'shadow-systems',
    episodeNumber: 1,
    title: 'Shadow Systems',
    subtitle: 'You\'re Already an Architect',
    description: 'You\'ve been building systems your entire life without realizing it. The spreadsheets, the workarounds, the processes you\'ve created to survive in broken systems—these are shadow systems. Recognizing them is the first step to intentional architecture.',
    youtubeId: '56Mk6uurvkQ',
    status: 'live',
    topics: ['Systems Thinking', 'Architecture', 'Hidden Patterns'],
  },
  {
    slug: 'setting-up-local-workbench',
    episodeNumber: 6,
    title: 'Setting Up Your Local Workbench',
    subtitle: 'Getting your environment ready for AI development',
    description: 'Learn how to set up your local workbench for AI-assisted development. Everything you need to start building with Claude Code on your own machine.',
    youtubeId: '56Mk6uurvkQ',
    status: 'live',
    topics: ['Setup', 'Development Environment', 'Getting Started'],
  },
  {
    slug: 'claude-code-excel-budget',
    episodeNumber: 3,
    title: 'Claude Code for Excel: Build Tools in Minutes (Budget Example)',
    subtitle: 'Build powerful Excel tools with AI assistance',
    description: 'See how Claude Code can help you build custom Excel tools in minutes. In this episode, we create a budget tool from scratch using natural conversation.',
    youtubeId: 'yngjDaVlaHY',
    status: 'live',
    topics: ['Claude Code', 'Excel', 'AI Tools', 'Budget'],
  },
  {
    slug: 'claude-code-folder-workflow',
    episodeNumber: 2,
    title: 'HOURS → MINUTES: Claude Code Folder Workflow (Windows Demo)',
    subtitle: 'Transform your workflow with Claude Code',
    description: 'Watch how Claude Code can transform hours of work into minutes. A practical Windows demonstration of folder-based workflows that any knowledge worker can use.',
    youtubeId: 'N_dAIr78fnE',
    status: 'live',
    topics: ['Claude Code', 'Workflow', 'Windows', 'Productivity'],
  },
]

export function getEpisodeBySlug(slug: string): Episode | undefined {
  return episodes.find(ep => ep.slug === slug)
}

export function getLiveEpisodes(): Episode[] {
  return episodes.filter(ep => ep.status === 'live')
}

export function getLatestEpisode(): Episode | undefined {
  const live = getLiveEpisodes()
  return live.length > 0 ? live[live.length - 1] : undefined
}
