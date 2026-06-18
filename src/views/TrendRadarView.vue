<script setup lang="ts">
import { ref } from 'vue'
import FetchToolbar from '@/components/trend/FetchToolbar.vue'
import RepoList from '@/components/trend/RepoList.vue'
import TrendSummary from '@/components/trend/TrendSummary.vue'
import TrendChart from '@/components/trend/TrendChart.vue'
import SubscribePlaceholder from '@/components/subscription/SubscribePlaceholder.vue'
import type { ScoredRepo } from '@/utils/score'

const loading = ref(false)
const error = ref<string | null>(null)
const repos = ref<ScoredRepo[]>([])
const selectedCategory = ref<string>('ai')
const selectedKeyword = ref<string>('')
const sortBy = ref<'score' | 'stars' | 'updated'>('score')

function handleFetched(payload: { repos: ScoredRepo[]; category: string; keyword: string }) {
  repos.value = payload.repos
  selectedCategory.value = payload.category
  selectedKeyword.value = payload.keyword
  error.value = null
}

function handleFetchFailed(message: string) {
  error.value = message
}

function handleLoadingState(isLoading: boolean) {
  loading.value = isLoading
}
</script>

<template>
  <div class="page">
    <header class="hero">
      <h1>开源趋势雷达</h1>
      <p class="subtitle">
        一个面向开发者和技术学习者的开源趋势发现工具。手动触发 GitHub 公开数据抓取，快速查看不同技术方向下当前值得关注的仓库，并生成前端规则驱动的简报摘要。
      </p>
    </header>

    <FetchToolbar
      :loading="loading"
      :sort-by="sortBy"
      @fetch="handleFetched"
      @fetch-failed="handleFetchFailed"
      @loading="handleLoadingState"
      @update:sort-by="sortBy = $event"
    />

    <section v-if="error" class="error-state">
      <p>{{ error }}</p>
    </section>

    <section v-if="repos.length > 0" class="content">
      <TrendSummary
        :repos="repos"
        :category="selectedCategory"
        :keyword="selectedKeyword"
      />

      <TrendChart :repos="repos" />

      <RepoList
        :repos="repos"
        :sort-by="sortBy"
      />
    </section>

    <SubscribePlaceholder />
  </div>
</template>

<style scoped>
.page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 32px 80px;
}

.hero {
  margin-bottom: 36px;
}

.hero h1 {
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 12px;
  background: linear-gradient(90deg, var(--accent), var(--accent2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.subtitle {
  color: var(--muted);
  font-size: 15px;
  max-width: 720px;
  margin: 0;
}

.error-state {
  margin: 24px 0;
  padding: 16px 20px;
  background: rgba(248, 113, 113, 0.1);
  border: 1px solid var(--danger);
  border-radius: 8px;
  color: var(--danger);
  font-family: var(--font-mono);
  font-size: 13px;
}

.content {
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

@media (max-width: 768px) {
  .page {
    padding: 32px 16px 64px;
  }

  .hero h1 {
    font-size: 28px;
  }
}
</style>
