import type { ScoredRepo } from '@/utils/score'
import { generateTrendSummary } from '@/utils/summary'

const categoryLabels: Record<string, string> = {
  ai: 'AI',
  frontend: '前端',
  backend: '后端',
  database: '数据库',
  devtools: '开发工具',
  automation: '自动化',
  infra: '基础设施'
}

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString('zh-CN')
}

export function downloadReportAsText(
  repos: ScoredRepo[],
  category: string,
  keyword?: string
): void {
  const categoryName = categoryLabels[category] || category
  const now = new Date().toLocaleString('zh-CN')
  const trendSummary = generateTrendSummary(repos, category, keyword)

  const lines: string[] = []

  lines.push('==================================================')
  lines.push('  开源趋势雷达 - 简报报告')
  lines.push('==================================================')
  lines.push('')
  lines.push(`生成时间：${now}`)
  lines.push(`赛道方向：${categoryName}`)
  if (keyword) {
    lines.push(`自定义关键词：${keyword}`)
  }
  lines.push(`候选仓库数：${repos.length}`)
  lines.push('')

  // 趋势总结
  if (trendSummary.overview) {
    lines.push('--------------------------------------------------')
    lines.push('  趋势总结')
    lines.push('--------------------------------------------------')
    lines.push('')
    lines.push(trendSummary.overview)
    lines.push('')
    if (trendSummary.trendDirection) {
      lines.push(trendSummary.trendDirection)
      lines.push('')
    }
    if (trendSummary.suggestions.length > 0) {
      lines.push('建议：')
      trendSummary.suggestions.forEach((s, i) => {
        lines.push(`  ${i + 1}. ${s}`)
      })
      lines.push('')
    }
  }

  lines.push('--------------------------------------------------')
  lines.push('  项目列表')
  lines.push('--------------------------------------------------')
  lines.push('')

  repos.forEach((repo, index) => {
    lines.push(`[${index + 1}] ${repo.full_name}`)
    lines.push(`    标题：${repo.full_name}`)
    lines.push(`    项目简介：${repo.description || '暂无描述'}`)
    lines.push(`    链接地址：${repo.html_url}`)
    lines.push(`    星标数：${repo.stargazers_count.toLocaleString()}`)
    lines.push(`    语言：${repo.language || '未知'}`)
    lines.push(`    更新时间：${formatDate(repo.pushed_at)}`)
    lines.push(`    评分：${(repo.score * 100).toFixed(0)}`)
    if (repo.reason.length > 0) {
      lines.push(`    推荐理由：${repo.reason.join('、')}`)
    }
    lines.push('')
  })

  lines.push('--------------------------------------------------')
  lines.push('  报告结束')
  lines.push('--------------------------------------------------')

  const content = lines.join('\n')
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = `趋势简报_${categoryName}_${Date.now()}.txt`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  URL.revokeObjectURL(url)
}
