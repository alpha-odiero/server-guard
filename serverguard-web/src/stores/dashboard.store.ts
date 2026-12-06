import { defineStore } from 'pinia'
import { dashboardMetrics, recentFindings, scoreTrend } from '@/data/dashboard'

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({ metrics: dashboardMetrics, recentFindings, trend: scoreTrend }),
})
