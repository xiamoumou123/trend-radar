<script setup lang="ts">
import { ref, computed } from 'vue'
import { fetchTrendingRepos } from '@/services/github'
import { scoreRepo } from '@/utils/score'
import { checkBannedKeyword } from '@/constants/bannedKeywords'
import type { ScoredRepo } from '@/utils/score'

const props = defineProps<{
  loading: boolean
  sortBy: 'score' | 'stars' | 'updated'
}>()

const emit = defineEmits<{
  (e: 'fetch', payload: { repos: ScoredRepo[]; category: string; keyword: string }): void
  (e: 'fetch-failed', message: string): void
  (e: 'loading', isLoading: boolean): void
  (e: 'update:sort-by', value: 'score' | 'stars' | 'updated'): void
}>()

const categories = [
  { value: 'ai', label: 'AI' },
  { value: 'frontend', label: '前端' },
  { value: 'backend', label: '后端' },
  { value: 'database', label: '数据库' },
  { value: 'devtools', label: '开发工具' },
  { value: 'automation', label: '自动化' },
  { value: 'infra', label: '基础设施' }
]

const selectedCategory = ref('ai')
const keyword = ref('')
const bannedWarning = ref<string | null>(null)

const keywordHasBanned = computed(() => {
  return checkBannedKeyword(keyword.value) !== null
})

function handleKeywordInput() {
  const banned = checkBannedKeyword(keyword.value)
  bannedWarning.value = banned ? `关键词包含违禁词「${banned}」，请修改后重试。` : null
}

async function handleFetch() {
  const trimmed = keyword.value.trim()

  if (trimmed) {
    const banned = checkBannedKeyword(trimmed)
    if (banned) {
      bannedWarning.value = `关键词包含违禁词「${banned}」，请修改后重试。`
      return
    }
  }

  bannedWarning.value = null
  emit('loading', true)

  try {
    const response = await fetchTrendingRepos({
      category: selectedCategory.value,
      sortBy: props.sortBy,
      keyword: trimmed || undefined,
      perPage: 20
    })

    const scored = response.items.map(scoreRepo)
    emit('fetch', {
      repos: scored,
      category: selectedCategory.value,
      keyword: trimmed
    })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : '抓取失败，请稍后重试'
    emit('fetch-failed', message)
  } finally {
    emit('loading', false)
  }
}
</script>

<template>
  <div class="toolbar">
    <div class="category-tabs">
      <button
        v-for="category in categories"
        :key="category.value"
        :class="['tab', { active: selectedCategory === category.value }]"
        @click="selectedCategory = category.value"
      >
        {{ category.label }}
      </button>
    </div>

    <div class="actions">
      <div class="keyword-wrapper">
        <input
          v-model="keyword"
          type="text"
          class="keyword-input"
          :class="{ 'input-error': keywordHasBanned }"
          placeholder="自定义关键词，如：RAG、WebAssembly"
          @input="handleKeywordInput"
          @keyup.enter="handleFetch"
        />
        <p v-if="bannedWarning" class="banned-warning">{{ bannedWarning }}</p>
      </div>

      <select
        class="sort-select"
        :value="sortBy"
        @change="emit('update:sort-by', ($event.target as HTMLSelectElement).value as 'score' | 'stars' | 'updated')"
      >
        <option value="score">按综合评分</option>
        <option value="stars">按星标数</option>
        <option value="updated">按更新时间</option>
      </select>

      <button
        class="fetch-button"
        :disabled="loading || keywordHasBanned"
        @click="handleFetch"
      >
        {{ loading ? '抓取中...' : '抓取趋势' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.toolbar {
  padding: 20px 24px;
  background: var(--bg2);
  border: 1px solid var(--rule);
  border-radius: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
}

.category-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tab {
  padding: 6px 14px;
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--rule);
  border-radius: 999px;
  font-size: 13px;
  transition: all 0.2s;
}

.tab:hover {
  color: var(--ink);
  border-color: var(--accent);
}

.tab.active {
  background: var(--accent);
  color: var(--bg);
  border-color: var(--accent);
}

.actions {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

.keyword-wrapper {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.keyword-input {
  padding: 6px 12px;
  background: var(--bg);
  color: var(--ink);
  border: 1px solid var(--rule);
  border-radius: 6px;
  font-size: 13px;
  width: 200px;
  outline: none;
  transition: border-color 0.2s;
}

.keyword-input:focus {
  border-color: var(--accent);
}

.keyword-input.input-error {
  border-color: var(--danger);
}

.keyword-input::placeholder {
  color: var(--muted);
}

.banned-warning {
  margin: 0;
  font-size: 12px;
  color: var(--danger);
  max-width: 200px;
}

.sort-select {
  padding: 6px 12px;
  background: var(--bg);
  color: var(--ink);
  border: 1px solid var(--rule);
  border-radius: 6px;
  font-size: 13px;
}

.fetch-button {
  padding: 8px 20px;
  background: linear-gradient(90deg, var(--accent), var(--accent2));
  color: var(--bg);
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  transition: opacity 0.2s;
}

.fetch-button:hover:not(:disabled) {
  opacity: 0.9;
}

.fetch-button:disabled {
  opacity: 0.5;
}

@media (max-width: 768px) {
  .toolbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .keyword-input {
    width: 100%;
  }
}
</style>
