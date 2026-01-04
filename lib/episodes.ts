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
    description: 'The world you operate in today is fundamentally different from the one you grew up learning about. AI, automation, and rapid change have rewritten the rules. In this episode, we explore what\'s actually different and why understanding this shift is the first step to thriving in it.',
    youtubeId: 'OhzIHsDpajk',
    status: 'live',
    topics: ['AI', 'Systems Thinking', 'Change'],
  },
  {
    slug: 'shadow-systems',
    episodeNumber: 1,
    title: 'Shadow Systems',
    subtitle: 'You\'re Already an Architect',
    description: 'You\'ve been building systems your entire life without realizing it. The spreadsheets, the workarounds, the processes you\'ve created to survive in broken systems—these are shadow systems. Recognizing them is the first step to intentional architecture.',
    youtubeId: '',
    status: 'coming-soon',
    topics: ['Systems Thinking', 'Architecture', 'Hidden Patterns'],
  },
  {
    slug: 'ai-as-junior-assistant',
    episodeNumber: 2,
    title: 'AI as Your Junior Assistant, Not a Magic',
    subtitle: 'Practical wisdom for working with AI',
    description: 'AI isn\'t magic, and it isn\'t a replacement for your thinking. It\'s more like a very capable junior assistant—one that needs guidance, context, and clear direction. Learn how to work with AI effectively by understanding what it actually is.',
    youtubeId: '',
    status: 'coming-soon',
    topics: ['AI Philosophy', 'Practical AI', 'Collaboration'],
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
