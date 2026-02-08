export interface Episode {
  slug: string
  episodeNumber?: number
  title: string
  subtitle: string
  description: string
  youtubeId: string
  status: 'live' | 'coming-soon'
  type: 'tutorial' | 'series'
  topics: string[]
}

export const episodes: Episode[] = [
  // === TUTORIALS (standalone demos) ===
  {
    slug: 'claude-code-folder-workflow',
    title: 'HOURS → MINUTES: Claude Code Folder Workflow (Windows Demo)',
    subtitle: 'Transform your workflow with Claude Code',
    description: 'Watch how Claude Code can transform hours of work into minutes. A practical Windows demonstration of folder-based workflows that any knowledge worker can use.',
    youtubeId: 'N_dAIr78fnE',
    status: 'live',
    type: 'tutorial',
    topics: ['Claude Code', 'Workflow', 'Windows', 'Productivity'],
  },
  {
    slug: 'claude-code-excel-budget',
    title: 'Claude Code for Excel: Build Tools in Minutes (Budget Example)',
    subtitle: 'Build powerful Excel tools with AI assistance',
    description: 'See how Claude Code can help you build custom Excel tools in minutes. In this episode, we create a budget tool from scratch using natural conversation.',
    youtubeId: 'yngjDaVlaHY',
    status: 'live',
    type: 'tutorial',
    topics: ['Claude Code', 'Excel', 'AI Tools', 'Budget'],
  },

  // === SERIES (numbered episodes in learning order) ===
  {
    slug: 'ai-for-knowledge-workers',
    episodeNumber: 0,
    title: 'AI for Knowledge Workers Behind the Firewall',
    subtitle: 'Why this series exists',
    description: 'Most AI tutorials assume you can install anything, connect anything, and ship data anywhere. That\'s not real life behind a firewall. This series is for you.',
    youtubeId: 'OhzIHsDpajk',
    status: 'live',
    type: 'series',
    topics: ['AI', 'Enterprise', 'Getting Started'],
  },
  {
    slug: 'why-your-world-is-different',
    episodeNumber: 1,
    title: 'Why Your World Is Different',
    subtitle: 'The landscape has changed. Let\'s map it together.',
    description: 'The world of work has fundamentally shifted. In this episode, we explore what\'s actually changed and why traditional approaches no longer work.',
    youtubeId: 'yngjDaVlaHY',
    status: 'live',
    type: 'series',
    topics: ['AI', 'Systems Thinking', 'Change'],
  },
  {
    slug: 'shadow-systems',
    episodeNumber: 2,
    title: 'Shadow Systems: You\'re Already an Architect',
    subtitle: 'You\'re Already an Architect',
    description: 'You\'ve been building systems your entire life without realizing it. The spreadsheets, the workarounds, the processes you\'ve created to survive in broken systems—these are shadow systems. Recognizing them is the first step to intentional architecture.',
    youtubeId: '56Mk6uurvkQ',
    status: 'live',
    type: 'series',
    topics: ['Systems Thinking', 'Architecture', 'Hidden Patterns'],
  },
  {
    slug: 'ai-as-junior-assistant',
    episodeNumber: 3,
    title: 'AI as Your Junior Assistant, Not a Magic Wand',
    subtitle: 'Practical wisdom for working with AI',
    description: 'AI isn\'t magic, and it isn\'t a replacement for your thinking. It\'s more like a very capable junior assistant—one that needs guidance, context, and clear direction. Learn how to work with AI effectively by understanding what it actually is.',
    youtubeId: 'qoAe3JGDzfY',
    status: 'live',
    type: 'series',
    topics: ['AI Philosophy', 'Practical AI', 'Collaboration'],
  },
  {
    slug: 'safety-first',
    episodeNumber: 4,
    title: 'Safety First: What Never Leaves Your Network',
    subtitle: 'Security and privacy in AI workflows',
    description: 'Understanding what data stays local and what goes to the cloud. Learn how to work with AI tools while keeping sensitive information secure behind your firewall.',
    youtubeId: '6yo-M1K2P7w',
    status: 'live',
    type: 'series',
    topics: ['Security', 'Privacy', 'Enterprise AI'],
  },
  {
    slug: 'ai-toolkit-behind-firewall',
    episodeNumber: 5,
    title: 'Your AI Toolkit Behind the Firewall',
    subtitle: 'Tools that work in restricted environments',
    description: 'A practical guide to the AI tools that actually work in corporate environments with security restrictions. No cloud dependencies, no data leaks.',
    youtubeId: 'wyczFX-aQIg',
    status: 'live',
    type: 'series',
    topics: ['Tools', 'Enterprise', 'Local AI'],
  },
  {
    slug: 'setting-up-local-workbench',
    episodeNumber: 6,
    title: 'Setting Up Your Local Workbench',
    subtitle: 'Getting your environment ready for AI development',
    description: 'Learn how to set up your local workbench for AI-assisted development. Everything you need to start building with Claude Code on your own machine.',
    youtubeId: '56Mk6uurvkQ',
    status: 'live',
    type: 'series',
    topics: ['Setup', 'Development Environment', 'Getting Started'],
  },
]

export function getEpisodeBySlug(slug: string): Episode | undefined {
  return episodes.find(ep => ep.slug === slug)
}

export function getLiveEpisodes(): Episode[] {
  return episodes.filter(ep => ep.status === 'live')
}

export function getTutorials(): Episode[] {
  return episodes.filter(ep => ep.type === 'tutorial' && ep.status === 'live')
}

export function getSeriesEpisodes(): Episode[] {
  return episodes
    .filter(ep => ep.type === 'series')
    .sort((a, b) => (a.episodeNumber || 0) - (b.episodeNumber || 0))
}

export function getLatestTutorial(): Episode | undefined {
  const tutorials = getTutorials()
  return tutorials.length > 0 ? tutorials[0] : undefined
}

export function getLatestEpisode(): Episode | undefined {
  const tutorials = getTutorials()
  return tutorials.length > 0 ? tutorials[0] : undefined
}
