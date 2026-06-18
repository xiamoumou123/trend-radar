<script setup lang="ts">
import { computed } from 'vue'
import type { ScoredRepo } from '@/utils/score'
import { generateTrendSummary } from '@/utils/summary'
import { downloadReportAsText } from '@/utils/download'

const props = defineProps<{
  repos: ScoredRepo[]
  category: string
  keyword?: string
}>()

const categoryLabels: Record<string, string> = {
  ai: 'AI',
  frontend: '前端',
  backend: '后端',
  database: '数据库',
  devtools: '开发工具',
  automation: '自动化',
  infra: '基础设施'
}

const topRepos = computed(() => props.repos.slice(0, 3))

const languageDistribution = computed(() => {
  const map = new Map<string, number>()
  props.repos.forEach((repo) => {
    if (repo.language) {
      map.set(repo.language, (map.get(repo.language) || 0) + 1)
    }
  })
  return Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
})

const totalStars = computed(() =>
  props.repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)
)

const averageScore = computed(() => {
  if (props.repos.length === 0) return 0
  const sum = props.repos.reduce((acc, repo) => acc + repo.score, 0)
  return sum / props.repos.length
})

const summaryText = computed(() => {
  const categoryName = categoryLabels[props.category] || props.category
  const topLanguage = languageDistribution.value[0]?.[0] || '未知'
  const keywordPart = props.keyword ? `「${props.keyword}」相关的` : ''
  return (
    `本次${keywordPart}「${categoryName}」方向共抓取到 ${props.repos.length} 个候选仓库，` +
    `累计星标 ${totalStars.value.toLocaleString()}，` +
    `主要语言集中在 ${topLanguage}。` +
    `推荐优先关注近期持续更新、社区贡献活跃且技术标签丰富的仓库。`
  )
})

const trendSummary = computed(() =>
  generateTrendSummary(props.repos, props.category, props.keyword)
)

function handleDownload() {
  downloadReportAsText(props.repos, props.category, props.keyword)
}
</script>

<template>
  <section class="summary">
    <header class="header">
      <div class="title-group">
        <h2>简报摘要</h2>
        <span class="badge">{{ categoryLabels[category] || category }}</span>
        <span v-if="keyword" class="badge keyword-badge">"{{ keyword }}"</span>
      </div>
      <button class="download-btn" @click="handleDownload">
        下载简报 (.txt)
      </button>
    </header>

    <div class="kpis">
      <div class="kpi">
        <span class="kpi-value">{{ repos.length }}</span>
        <span class="kpi-label">候选仓库</span>
      </div>
      <div class="kpi">
        <span class="kpi-value">{{ totalStars.toLocaleString() }}</span>
        <span class="kpi-label">累计星标</span>
      </div>
      <div class="kpi">
        <span class="kpi-value">{{ (averageScore * 100).toFixed(0) }}</span>
        <span class="kpi-label">平均评分</span>
      </div>
    </div>

    <p class="text">{{ summaryText }}</p>

    <!-- 趋势总结语 -->
    <div v-if="trendSummary.overview" class="trend-summary">
      <h3>趋势总结</h3>
      <p class="trend-overview">{{ trendSummary.overview }}</p>
      <p v-if="trendSummary.trendDirection" class="trend-direction">
        {{ trendSummary.trendDirection }}
      </p>
      <div v-if="trendSummary.suggestions.length > 0" class="suggestions">
        <h4>建议</h4>
        <ul>
          <li v-for="(item, idx) in trendSummary.suggestions" :key="idx">
            {{ item }}
          </li>
        </ul>
      </div>
    </div>

    <div class="block">
      <h3>推荐关注</h3>
      <ul>
        <li v-for="repo in topRepos" :key="repo.id">
          <a :href="repo.html_url" target="_blank" rel="noopener">{{ repo.full_name }}</a>
          <span class="muted">— {{ repo.description?.slice(0, 60) || '暂无描述' }}</span>
        </li>
      </ul>
    </div>

    <div v-if="languageDistribution.length > 0" class="block">
      <h3>主要语言</h3>
      <div class="lang-list">
        <span v-for="[lang, count] in languageDistribution" :key="lang" class="lang-item">
          {{ lang }} × {{ count }}
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.summary {
  padding: 24px;
  background: var(--bg2);
  border: 1px solid var(--rule);
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid var(--rule);
  padding-bottom: 12px;
}

.title-group {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.header h2 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  color: var(--ink);
}

.badge {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent);
  background: rgba(56, 189, 248, 0.1);
  padding: 2px 10px;
  border-radius: 999px;
}

.keyword-badge {
  color: var(--accent2);
  background: rgba(129, 140, 248, 0.1);
}

.download-btn {
  padding: 6px 16px;
  background: transparent;
  color: var(--accent);
  border: 1px solid var(--accent);
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.2s;
  flex-shrink: 0;
}

.download-btn:hover {
  background: rgba(56, 189, 248, 0.1);
}

.kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
}

.kpi {
  padding: 16px;
  background: var(--bg);
  border: 1px solid var(--rule);
  border-radius: 8px;
  text-align: center;
}

.kpi-value {
  display: block;
  font-family: var(--font-mono);
  font-size: 24px;
  font-weight: 700;
  color: var(--accent);
}

.kpi-label {
  display: block;
  font-size: 12px;
  color: var(--muted);
  margin-top: 4px;
}

.text {
  color: var(--ink);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.trend-summary {
  padding: 16px 20px;
  background: var(--bg);
  border: 1px solid var(--rule);
  border-left: 3px solid var(--accent);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.trend-summary h3 {
  font-size: 15px;
  font-weight: 700;
  color: var(--accent);
  margin: 0;
}

.trend-summary h4 {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink);
  margin: 0 0 6px;
}

.trend-overview {
  color: var(--ink);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.trend-direction {
  color: var(--accent2);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.suggestions ul {
  margin: 0;
  padding-left: 20px;
}

.suggestions li {
  font-size: 13px;
  color: var(--muted);
  margin-bottom: 4px;
  line-height: 1.6;
}

.block h3 {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
  margin: 0 0 10px;
}

.block ul {
  margin: 0;
  padding-left: 20px;
}

.block li {
  font-size: 13px;
  color: var(--ink);
  margin-bottom: 6px;
}

.block li a {
  font-weight: 600;
}

.muted {
  color: var(--muted);
}

.lang-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.lang-item {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent2);
  background: rgba(129, 140, 248, 0.1);
  padding: 4px 10px;
  border-radius: 999px;
}

@media (max-width: 768px) {
  .header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
