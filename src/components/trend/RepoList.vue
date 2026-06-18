<script setup lang="ts">
import { computed } from 'vue'
import { sortRepos } from '@/utils/score'
import type { ScoredRepo } from '@/utils/score'
import RepoCard from './RepoCard.vue'

const props = defineProps<{
  repos: ScoredRepo[]
  sortBy: 'score' | 'stars' | 'updated'
}>()

const sortedRepos = computed(() => sortRepos(props.repos, props.sortBy))
</script>

<template>
  <section class="repo-list">
    <header class="header">
      <h2>仓库榜单</h2>
      <span class="count">共 {{ repos.length }} 个项目</span>
    </header>

    <div class="cards">
      <RepoCard
        v-for="repo in sortedRepos"
        :key="repo.id"
        :repo="repo"
      />
    </div>
  </section>
</template>

<style scoped>
.repo-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  border-bottom: 1px solid var(--rule);
  padding-bottom: 12px;
}

.header h2 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  color: var(--ink);
}

.count {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}

@media (max-width: 768px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
