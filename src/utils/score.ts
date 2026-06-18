import type { GitHubRepo } from '@/services/github'

export interface ScoredRepo extends GitHubRepo {
  score: number
  reason: string[]
}

function parseTimestamp(value: string): number {
  return new Date(value).getTime()
}

function calculateRecencyScore(pushedAt: string): number {
  const pushed = parseTimestamp(pushedAt)
  const now = Date.now()
  const diffDays = (now - pushed) / (1000 * 60 * 60 * 24)

  if (diffDays <= 3) return 1
  if (diffDays <= 7) return 0.8
  if(diffDays <= 14) return 0.6
  if (diffDays <= 30) return 0.4
  return 0.2
}

function calculateTopicScore(topics: string[]): number {
  if (!topics || topics.length === 0) return 0
  return Math.min(topics.length * 0.2, 1)
}

export function scoreRepo(repo: GitHubRepo): ScoredRepo {
  const starScore = Math.min(repo.stargazers_count / 2000, 1)
  const forkScore = Math.min(repo.forks_count / 500, 1)
  const recencyScore = calculateRecencyScore(repo.pushed_at)
  const topicScore = calculateTopicScore(repo.topics)

  const score =
    starScore * 0.4 +
    forkScore * 0.2 +
    recencyScore * 0.25 +
    topicScore * 0.15

  const reason: string[] = []

  if (starScore > 0.6) reason.push('星标增长显著')
  if (forkScore > 0.5) reason.push('社区贡献活跃')
  if (recencyScore > 0.7) reason.push('近期持续更新')
  if (topicScore > 0.5) reason.push('技术标签丰富')
  if (reason.length === 0) reason.push('综合评分候选')

  return {
    ...repo,
    score,
    reason
  }
}

export function sortRepos(
  repos: ScoredRepo[],
  sortBy: 'score' | 'stars' | 'updated'
): ScoredRepo[] {
  const sorted = [...repos]

  switch (sortBy) {
    case 'stars':
      sorted.sort((a, b) => b.stargazers_count - a.stargazers_count)
      break
    case 'updated':
      sorted.sort((a, b) => parseTimestamp(b.pushed_at) - parseTimestamp(a.pushed_at))
      break
    case 'score':
    default:
      sorted.sort((a, b) => b.score - a.score)
      break
  }

  return sorted
}
