const GITHUB_API_BASE = 'https://api.github.com'

export interface GitHubRepo {
  id: number
  full_name: string
  description: string | null
  html_url: string
  stargazers_count: number
  forks_count: number
  open_issues_count: number
  language: string | null
  topics: string[]
  updated_at: string
  pushed_at: string
  created_at: string
}

export interface GitHubSearchResponse {
  total_count: number
  incomplete_results: boolean
  items: GitHubRepo[]
}

export interface FetchTrendOptions {
  category: string
  sortBy: 'score' | 'stars' | 'updated'
  keyword?: string
  perPage?: number
}

function buildQuery(category: string, keyword?: string): string {
  const today = new Date()
  const oneWeekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
  const dateString = oneWeekAgo.toISOString().slice(0, 10)

  const queryMap: Record<string, string> = {
    ai: 'AI LLM agent',
    frontend: 'frontend vue react',
    backend: 'backend API server',
    database: 'database SQL vector',
    devtools: 'devtools CLI productivity',
    automation: 'automation workflow',
    infra: 'infrastructure devops cloud'
  }

  const text = queryMap[category] || category
  const keywordPart = keyword ? ` ${keyword}` : ''

  return `${text}${keywordPart} pushed:>${dateString} stars:>50`
}

export async function fetchTrendingRepos(
  options: FetchTrendOptions
): Promise<GitHubSearchResponse> {
  const { category, keyword, perPage = 20 } = options
  const query = buildQuery(category, keyword)
  const url = `${GITHUB_API_BASE}/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=${perPage}`

  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json'
    }
  })

  if (!response.ok) {
    if (response.status === 403) {
      throw new Error(
        'GitHub API 限流：当前请求频率过高，请稍后再试。未登录访问每小时限 60 次。'
      )
    }

    if (response.status === 422) {
      throw new Error('查询参数不合法，请刷新页面后重试。')
    }

    const body = await response.text().catch(() => '')
    throw new Error(`GitHub 请求失败 (${response.status}): ${body}`)
  }

  return response.json()
}
