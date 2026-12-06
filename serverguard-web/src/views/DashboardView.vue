<script setup lang="ts">
import { computed } from 'vue'
import { Doughnut, Line } from 'vue-chartjs'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Filler } from 'chart.js'
import { ShieldCheck, AlertTriangle, CircleAlert, ListChecks } from '@/utils/icons'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'
import { useDashboardStore } from '@/stores/dashboard.store'
import { formatDate } from '@/utils/formatters'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Filler)
const dash = useDashboardStore()

const distribution = computed(() => ({
  labels: ['Passed', 'Failed', 'Warnings'],
  datasets: [{ data: [dash.metrics.passedChecks, dash.metrics.failedChecks, dash.metrics.warnings], backgroundColor: ['#16a34a', '#dc2626', '#f59e0b'], borderWidth: 0 }]
}))
const trend = computed(() => ({
  labels: dash.trend.map((t) => t.date.slice(5)),
  datasets: [{ label: 'Score', data: dash.trend.map((t) => t.score), borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,.12)', fill: true, tension: 0.35 }]
}))
const commonOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' as const } } }
function sevVariant(sev: string){ return sev==='critical'?'danger':sev==='high'?'warning':sev==='medium'?'info':'neutral' }
</script>
<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h1>Security Dashboard</h1><p class="muted">
          Overview of your Linux server security posture. <BaseBadge variant="info">
            Sample data
          </BaseBadge>
        </p>
      </div>
      <div class="muted">
        Last audit: {{ formatDate(dash.metrics.lastAudit) }}
      </div>
    </div>

    <div class="stats-grid">
      <BaseCard class="stat">
        <div class="stat-icon ok">
          <ShieldCheck :size="20" />
        </div><div>
          <div class="stat-label">
            Security Score
          </div><div class="stat-value">
            {{ dash.metrics.score }} <small>/100 ({{ dash.metrics.grade }})</small>
          </div>
        </div>
      </BaseCard>
      <BaseCard class="stat">
        <div class="stat-icon bad">
          <CircleAlert :size="20" />
        </div><div>
          <div class="stat-label">
            Failed Checks
          </div><div class="stat-value">
            {{ dash.metrics.failedChecks }}
          </div>
        </div>
      </BaseCard>
      <BaseCard class="stat">
        <div class="stat-icon warn">
          <AlertTriangle :size="20" />
        </div><div>
          <div class="stat-label">
            Warnings
          </div><div class="stat-value">
            {{ dash.metrics.warnings }}
          </div>
        </div>
      </BaseCard>
      <BaseCard class="stat">
        <div class="stat-icon info">
          <ListChecks :size="20" />
        </div><div>
          <div class="stat-label">
            Total Checks
          </div><div class="stat-value">
            {{ dash.metrics.totalChecks }}
          </div>
        </div>
      </BaseCard>
    </div>

    <div class="charts-grid">
      <BaseCard>
        <template #header>
          <h3>Results Distribution</h3>
        </template>
        <div class="chart-box">
          <Doughnut
            :data="distribution"
            :options="commonOptions"
          />
        </div>
      </BaseCard>
      <BaseCard>
        <template #header>
          <h3>Score Trend</h3>
        </template>
        <div class="chart-box">
          <Line
            :data="trend"
            :options="{...commonOptions, scales:{y:{min:0,max:100}}}"
          />
        </div>
      </BaseCard>
    </div>

    <BaseCard>
      <template #header>
        <div class="row-between">
          <h3>Recent Findings</h3><RouterLink
            to="/reports"
            class="link"
          >View reports</RouterLink>
        </div>
      </template>
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Check</th><th>Module</th><th>Severity</th><th>Status</th><th>Host</th></tr></thead>
          <tbody>
            <tr
              v-for="f in dash.recentFindings"
              :key="f.id"
            >
              <td>{{ f.title }}</td><td>{{ f.module }}</td>
              <td>
                <BaseBadge :variant="sevVariant(f.severity)">
                  {{ f.severity }}
                </BaseBadge>
              </td>
              <td>
                <BaseBadge :variant="f.status==='fail'?'danger':f.status==='warning'?'warning':'success'">
                  {{ f.status }}
                </BaseBadge>
              </td>
              <td class="muted">
                {{ f.host }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </BaseCard>
  </div>
</template>
<style scoped>
.page-head{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;flex-wrap:wrap}
.page-head h1{margin:0 0 4px}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.stat{display:flex;gap:14px;align-items:center}
.stat-icon{width:42px;height:42px;border-radius:10px;display:grid;place-items:center}
.stat-icon.ok{background:#dcfce7;color:#166534}.stat-icon.bad{background:#fee2e2;color:#991b1b}.stat-icon.warn{background:#fef3c7;color:#92400e}.stat-icon.info{background:#dbeafe;color:#1e40af}
.stat-label{color:var(--muted);font-size:.85rem}.stat-value{font-size:1.6rem;font-weight:800}.stat-value small{font-size:.85rem;color:var(--muted);font-weight:600}
.charts-grid{display:grid;grid-template-columns:1fr 2fr;gap:16px}
.chart-box{height:280px}
.row-between{display:flex;justify-content:space-between;align-items:center;gap:12px}
.link{color:var(--primary);text-decoration:none;font-weight:600}
.table-wrap{overflow:auto}
.table{width:100%;border-collapse:collapse}.table th,.table td{padding:10px 8px;border-bottom:1px solid var(--border);text-align:left;font-size:.9rem}
.table th{color:var(--muted);font-weight:700}
@media (max-width:1000px){.stats-grid{grid-template-columns:1fr 1fr}.charts-grid{grid-template-columns:1fr}}
@media (max-width:640px){.stats-grid{grid-template-columns:1fr}}
</style>
