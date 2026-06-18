import { createRouter, createWebHashHistory } from 'vue-router'
import TrendRadarView from '@/views/TrendRadarView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'trend-radar',
      component: TrendRadarView
    }
  ]
})

export default router
