import type { ScoredRepo } from '@/utils/score'

const categoryLabels: Record<string, string> = {
  ai: 'AI',
  frontend: '前端',
  backend: '后端',
  database: '数据库',
  devtools: '开发工具',
  automation: '自动化',
  infra: '基础设施'
}

interface TrendSummary {
  overview: string
  trendDirection: string
  suggestions: string[]
}

/**
 * 基于抓取数据自动生成趋势总结语
 */
export function generateTrendSummary(
  repos: ScoredRepo[],
  category: string,
  keyword?: string
): TrendSummary {
  if (repos.length === 0) {
    return {
      overview: '当前未抓取到符合条件的仓库，请尝试更换关键词或方向。',
      trendDirection: '',
      suggestions: []
    }
  }

  const categoryName = categoryLabels[category] || category
  const keywordPart = keyword ? `「${keyword}」相关的` : ''

  // 统计语言分布
  const langMap = new Map<string, number>()
  repos.forEach((r) => {
    if (r.language) langMap.set(r.language, (langMap.get(r.language) || 0) + 1)
  })
  const topLangs = Array.from(langMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([lang]) => lang)

  // 统计 topics
  const topicMap = new Map<string, number>()
  repos.forEach((r) => {
    r.topics.forEach((t) => topicMap.set(t, (topicMap.get(t) || 0) + 1))
  })
  const topTopics = Array.from(topicMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([topic]) => topic)

  // 活跃度分析
  const now = Date.now()
  const avgPushedDays =
    repos.reduce((sum, r) => sum + (now - new Date(r.pushed_at).getTime()), 0) /
    repos.length /
    (1000 * 60 * 60 * 24)
  const activeCount = repos.filter(
    (r) => (now - new Date(r.pushed_at).getTime()) / (1000 * 60 * 60 * 24) <= 7
  ).length
  const activeRatio = activeCount / repos.length

  // 星标分析
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0)
  const avgStars = totalStars / repos.length

  // 生成 overview
  const overview = [
    `本次${keywordPart}「${categoryName}」方向共抓取到 ${repos.length} 个候选仓库，`,
    `累计星标 ${totalStars.toLocaleString()}，平均星标 ${Math.round(avgStars).toLocaleString()}。`,
    topLangs.length > 0 ? `主要技术栈集中在 ${topLangs.join('、')}。` : ''
  ].join('')

  // 生成趋势判断
  let trendDirection = ''

  if (activeRatio >= 0.6) {
    trendDirection = `近期活跃度较高，${activeCount} 个项目在过去一周内持续更新，说明该方向当前处于快速迭代期。`
  } else if (activeRatio >= 0.3) {
    trendDirection = `近期约 ${activeCount} 个项目保持活跃更新，整体节奏稳健，适合持续关注。`
  } else {
    trendDirection = `近期更新频率较低，建议重点关注仍在活跃维护的项目。`
  }

  if (topTopics.length > 0) {
    trendDirection += `热门技术主题包括 ${topTopics.join('、')}，反映出当前社区关注焦点。`
  }

  // 生成建议
  const suggestions: string[] = []

  if (keyword) {
    suggestions.push(`围绕「${keyword}」的项目中，优先关注星标增长较快且近期活跃的仓库。`)
  }

  if (topLangs.length > 0) {
    suggestions.push(`当前 ${categoryName} 方向主流语言为 ${topLangs[0]}，建议结合个人技术栈选择切入点。`)
  }

  if (avgStars > 1000) {
    suggestions.push('头部项目星标较高，适合学习架构设计和最佳实践。')
  } else {
    suggestions.push('候选项目多为新兴仓库，适合早期参与和技术储备。')
  }

  suggestions.push('建议定期抓取跟踪变化，结合自身学习路线做深度筛选。')

  return { overview, trendDirection, suggestions }
}
