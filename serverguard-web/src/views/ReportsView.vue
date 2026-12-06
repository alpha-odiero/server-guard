<script setup lang="ts">
import { ref, computed } from 'vue'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import { sampleReports } from '@/data/reports'
import { formatDate } from '@/utils/formatters'
import { downloadText, toCsv } from '@/utils/export'
import type { AuditReport } from '@/types/reports'

const query = ref('')
const selected = ref<AuditReport>(sampleReports[0])
const filtered = computed(() => sampleReports.filter(r => ((r.hostname||r.host) + r.id + (r.riskLevel||'')).toLowerCase().includes(query.value.toLowerCase())))

function exportJson(report: AuditReport) {
  downloadText(`${report.id}.json`, JSON.stringify(report, null, 2), 'application/json')
}
function exportCsv(report: AuditReport) {
  const rows = report.findings.map(f => ({ id: f.id, title: f.title, severity: f.severity, status: f.status, recommendation: f.remediation }))
  downloadText(`${report.id}.csv`, toCsv(rows), 'text/csv')
}
function riskVariant(r: string){ return r==='Low'?'success':r==='Moderate'?'info':r==='Elevated'?'warning':'danger' }
function sevVariant(sev: string){ return sev==='critical'?'danger':sev==='high'?'warning':sev==='medium'?'info':'neutral' }
</script>
<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h1>Audit Reports</h1><p class="muted">
          Sample reports for learning. <BaseBadge variant="info">
            Demo data
          </BaseBadge>
        </p>
      </div>
    </div>
    <div class="layout">
      <BaseCard>
        <template #header>
          <h3>Reports</h3>
        </template>
        <input
          v-model="query"
          class="input"
          placeholder="Filter reports..."
        >
        <div class="list">
          <button
            v-for="r in filtered"
            :key="r.id"
            class="report-item"
            :class="{active:selected?.id===r.id}"
            @click="selected=r"
          >
            <div class="row">
              <strong>{{ r.hostname || r.host }}</strong><BaseBadge :variant="riskVariant(r.riskLevel || r.status)">
                {{ r.score }}
              </BaseBadge>
            </div>
            <div class="muted small">
              {{ formatDate(r.timestamp || r.createdAt) }}
            </div>
            <div class="muted small">
              {{ r.id }}
            </div>
          </button>
        </div>
      </BaseCard>

      <BaseCard v-if="selected">
        <template #header>
          <div class="row between">
            <div>
              <h3>{{ selected.hostname || selected.host }}</h3><div class="muted small">
                {{ selected.id }} • {{ formatDate(selected.timestamp || selected.createdAt) }}
              </div>
            </div>
            <div class="actions">
              <BaseButton
                variant="secondary"
                size="sm"
                @click="exportJson(selected)"
              >
                Export JSON
              </BaseButton>
              <BaseButton
                variant="secondary"
                size="sm"
                @click="exportCsv(selected)"
              >
                Export CSV
              </BaseButton>
            </div>
          </div>
        </template>
        <div class="summary">
          <div class="sum">
            <span class="muted small">Score</span><strong>{{ selected.score }}/100 ({{ selected.grade }})</strong>
          </div>
          <div class="sum">
            <span class="muted small">Risk</span><BaseBadge :variant="riskVariant(selected.riskLevel || selected.status)">
              {{ selected.riskLevel || selected.status }}
            </BaseBadge>
          </div>
          <div class="sum">
            <span class="muted small">Passed</span><strong>{{ selected.summary.passed }}</strong>
          </div>
          <div class="sum">
            <span class="muted small">Failed</span><strong class="bad">{{ selected.summary.failed }}</strong>
          </div>
          <div class="sum">
            <span class="muted small">Warnings</span><strong class="warn">{{ selected.summary.warnings }}</strong>
          </div>
        </div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>ID</th><th>Finding</th><th>Severity</th><th>Status</th><th>Recommendation</th></tr></thead>
            <tbody>
              <tr
                v-for="f in selected.findings"
                :key="f.id"
              >
                <td class="muted">
                  {{ f.id }}
                </td>
                <td>{{ f.title }}</td>
                <td>
                  <BaseBadge :variant="sevVariant(f.severity)">
                    {{ f.severity }}
                  </BaseBadge>
                </td>
                <td>
                  <BaseBadge :variant="f.status==='pass'?'success':f.status==='fail'?'danger':'warning'">
                    {{ f.status }}
                  </BaseBadge>
                </td>
                <td class="muted">
                  {{ f.remediation }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="muted small foot">
          Reports are sample data bundled with the app for demonstration.
        </p>
      </BaseCard>
    </div>
  </div>
</template>
<style scoped>
.page-head h1{margin:0 0 4px}
.layout{display:grid;grid-template-columns:320px 1fr;gap:16px;align-items:start}
.input{width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:8px;margin-bottom:10px}
.list{display:flex;flex-direction:column;gap:8px;max-height:65vh;overflow:auto}
.report-item{text-align:left;padding:12px;border:1px solid var(--border);border-radius:10px;background:#fff;cursor:pointer}
.report-item.active{border-color:#93c5fd;background:#f8fbff}
.row{display:flex;justify-content:space-between;gap:8px}.between{align-items:flex-start}
.small{font-size:.82rem}
.actions{display:flex;gap:8px;flex-wrap:wrap}
.summary{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:14px}
.sum{padding:10px 12px;background:#f8fafc;border:1px solid var(--border);border-radius:8px;min-width:100px;display:flex;flex-direction:column;gap:4px}
.bad{color:var(--danger)} .warn{color:#b45309}
.table-wrap{overflow:auto}
.table{width:100%;border-collapse:collapse}.table th,.table td{padding:10px 8px;border-bottom:1px solid var(--border);text-align:left;vertical-align:top;font-size:.88rem}
.table th{color:var(--muted)}
.foot{margin-top:12px}
@media (max-width:1000px){.layout{grid-template-columns:1fr}}
</style>
