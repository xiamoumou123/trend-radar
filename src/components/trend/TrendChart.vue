<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import * as echarts from 'echarts'
import type { ScoredRepo } from '@/utils/score'

const props = defineProps<{
  repos: ScoredRepo[]
}>()

const chartContainer = ref<HTMLDivElement | null>(null)
let chartInstance: echarts.ECharts | null = null

function renderChart() {
  if (!chartContainer.value) return

  if (!chartInstance) {
    chartInstance = echarts.init(chartContainer.value, 'dark')
  }

  const topRepos = props.repos.slice(0, 10)

  chartInstance.setOption({
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '8%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      name: '星标数',
      axisLabel: { color: '#94a3b8' },
      splitLine: { lineStyle: { color: '#334155' } }
    },
    yAxis: {
      type: 'category',
      data: topRepos.map((repo) => repo.full_name.split('/')[1] || repo.full_name),
      axisLabel: { color: '#f1f5f9' },
      inverse: true
    },
    series: [
      {
        name: '星标',
        type: 'bar',
        data: topRepos.map((repo) => repo.stargazers_count),
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: '#38bdf8' },
            { offset: 1, color: '#818cf8' }
          ])
        },
        label: {
          show: true,
          position: 'right',
          color: '#94a3b8',
          fontFamily: 'monospace'
        }
      }
    ],
    animation: false
  })

  chartInstance.resize()
}

onMounted(() => {
  renderChart()
})

onBeforeUnmount(() => {
  chartInstance?.dispose()
  chartInstance = null
})

watch(
  () => props.repos,
  () => {
    renderChart()
  },
  { deep: true }
)

function handleResize() {
  chartInstance?.resize()
}

if (typeof window !== 'undefined') {
  window.addEventListener('resize', handleResize)
}
</script>

<template>
  <section class="chart-panel">
    <h3 class="title">Top 10 仓库星标分布</h3>
    <div ref="chartContainer" class="chart-container"></div>
  </section>
</template>

<style scoped>
.chart-panel {
  padding: 24px;
  background: var(--bg2);
  border: 1px solid var(--rule);
  border-radius: 10px;
}

.title {
  font-size: 16px;
  font-weight: 600;
  color: var(--ink);
  margin: 0 0 16px;
}

.chart-container {
  width: 100%;
  min-height: 360px;
}
</style>
