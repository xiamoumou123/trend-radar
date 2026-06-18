<script setup lang="ts">
import type { ScoredRepo } from '@/utils/score'

defineProps<{
  repo: ScoredRepo
}>()

function formatNumber(value: number): string {
  if (value >= 1000) {
    return (value / 1000).toFixed(1) + 'k'
  }
  return value.toString()
}

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString('zh-CN')
}
</script>

<template>
  <article class="card">
    <header class="card-header">
      <a :href="repo.html_url" target="_blank" rel="noopener" class="name">
        {{ repo.full_name }}
      </a>
      <span class="score" :title="'综合评分: ' + (repo.score * 100).toFixed(0)">
        {{ (repo.score * 100).toFixed(0) }}
      </span>
    </header>

    <p class="description">
      {{ repo.description || '暂无描述' }}
    </p>

    <div class="meta">
      <span v-if="repo.language" class="meta-item">
        <span class="dot" :style="{ background: repo.language === 'TypeScript' ? '#3178c6' : repo.language === 'Python' ? '#3572A5' : repo.language === 'Rust' ? '#dea584' : repo.language === 'Go' ? '#00ADD8' : '#94a3b8' }"></span>
        {{ repo.language }}
      </span>
      <span class="meta-item">★ {{ formatNumber(repo.stargazers_count) }}</span>
      <span class="meta-item">⑂ {{ formatNumber(repo.forks_count) }}</span>
      <span class="meta-item">更新于 {{ formatDate(repo.pushed_at) }}</span>
    </div>

    <div v-if="repo.topics && repo.topics.length > 0" class="topics">
      <span v-for="topic in repo.topics.slice(0, 4)" :key="topic" class="topic">
        {{ topic }}
      </span>
    </div>

    <div v-if="repo.reason.length > 0" class="reason">
      {{ repo.reason.join(' · ') }}
    </div>
  </article>
</template>

<style scoped>
.card {
  padding: 20px;
  background: var(--bg2);
  border: 1px solid var(--rule);
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: border-color 0.2s;
}

.card:hover {
  border-color: var(--accent);
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.name {
  font-size: 15px;
  font-weight: 600;
  color: var(--ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.name:hover {
  color: var(--accent);
  text-decoration: none;
}

.score {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--accent);
  background: rgba(56, 189, 248, 0.1);
  padding: 2px 8px;
  border-radius: 999px;
  flex-shrink: 0;
}

.description {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.5;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted);
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}

.topics {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.topic {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent2);
  background: rgba(129, 140, 248, 0.1);
  padding: 2px 8px;
  border-radius: 999px;
}

.reason {
  font-size: 12px;
  color: var(--success);
  padding-top: 6px;
  border-top: 1px dashed var(--rule);
}
</style>
