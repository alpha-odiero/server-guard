<script setup lang="ts">
import { computed } from 'vue'
import { Play, RotateCcw, ShieldCheck } from '@/utils/icons'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import { useScannerStore } from '@/stores/scanner.store'
import { formatDate } from '@/utils/formatters'

const store = useScannerStore()
const percent = computed(() => store.progress.total ? Math.round((store.progress.current / store.progress.total) * 100) : 0)
function sevVariant(sev: string){ return sev==='critical'?'danger':sev==='high'?'warning':sev==='medium'?'info':'neutral' }
</script>
<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h1>Security Scanner</h1><p class="muted">
          Run a safe local simulation of ServerGuard checks. <BaseBadge variant="info">
            No real commands executed
          </BaseBadge>
        </p>
      </div>
    </div>
    <div class="layout">
      <BaseCard>
        <template #header>
          <h3>Scan Configuration</h3>
        </template>
        <label class="field"><span>Target label (demo)</span><input
          v-model="store.options.target"
          class="input"
          placeholder="demo-server"
        ></label>
        <label class="check"><input
          v-model="store.options.safeMode"
          type="checkbox"
        > Safe mode (recommended)</label>
        <div class="modules">
          <div class="modules-head">
            <span>Modules</span><span class="muted">{{ store.options.modules.length }} selected</span>
          </div>
          <label
            v-for="m in store.availableModules"
            :key="m"
            class="check module"
          >
            <input
              v-model="store.options.modules"
              type="checkbox"
              :value="m"
            > {{ m }}
          </label>
        </div>
        <div class="actions">
          <BaseButton
            :disabled="store.isRunning || store.options.modules.length===0"
            @click="store.run()"
          >
            <Play :size="16" /> {{ store.isRunning ? 'Scanning...' : 'Run Scan' }}
          </BaseButton>
          <BaseButton
            variant="secondary"
            :disabled="store.isRunning"
            @click="store.reset()"
          >
            <RotateCcw :size="16" /> Reset
          </BaseButton>
        </div>
        <p class="muted small">
          This simulates ServerGuard's read-only checks in-browser for learning. Use the Python CLI for real authorized audits.
        </p>
      </BaseCard>

      <BaseCard>
        <template #header>
          <h3>Progress & Result</h3>
        </template>
        <div
          v-if="store.isRunning || store.progress.total"
          class="progress-wrap"
        >
          <div class="progress-meta">
            <span>{{ store.progress.checkTitle || 'Preparing...' }}</span><span>{{ percent }}%</span>
          </div>
          <div class="progress-bar">
            <div
              class="progress-fill"
              :style="{width: percent+'%'}"
            />
          </div>
          <div class="muted small">
            Module: {{ store.progress.module || '-' }} ({{ store.progress.current }}/{{ store.progress.total }})
          </div>
        </div>
        <div
          v-else
          class="muted"
        >
          No scan running yet.
        </div>

        <div
          v-if="store.result"
          class="result"
        >
          <div class="result-top">
            <div class="score-pill">
              <ShieldCheck :size="18" /> Score {{ store.result.score }}/100 ({{ store.result.grade }})
            </div>
            <BaseBadge :variant="store.result.riskLevel==='Low'?'success':store.result.riskLevel==='Moderate'?'info':'warning'">
              {{ store.result.riskLevel }} risk
            </BaseBadge>
          </div>
          <div class="muted small">
            Target: {{ store.result.target.hostname }} • {{ formatDate(store.result.timestamp) }} • {{ store.result.target.environment }}
          </div>
          <div class="summary">
            <div class="sum pass">
              <strong>{{ store.result.summary.passed }}</strong><span>Pass</span>
            </div>
            <div class="sum fail">
              <strong>{{ store.result.summary.failed }}</strong><span>Fail</span>
            </div>
            <div class="sum warn">
              <strong>{{ store.result.summary.warnings }}</strong><span>Warn</span>
            </div>
          </div>
          <div class="table-wrap">
            <table class="table">
              <thead><tr><th>Check</th><th>Severity</th><th>Status</th></tr></thead>
              <tbody>
                <tr
                  v-for="f in store.result.findings"
                  :key="f.id"
                >
                  <td>
                    {{ f.name }}<div class="muted small">
                      {{ f.categoryLabel }}
                    </div>
                  </td>
                  <td>
                    <BaseBadge :variant="sevVariant(f.riskLevel)">
                      {{ f.riskLevel }}
                    </BaseBadge>
                  </td>
                  <td>
                    <BaseBadge :variant="f.status==='pass'?'success':f.status==='fail'?'danger':'warning'">
                      {{ f.status || 'warning' }}
                    </BaseBadge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </BaseCard>
    </div>
  </div>
</template>
<style scoped>
.page-head h1{margin:0 0 4px}
.layout{display:grid;grid-template-columns:380px 1fr;gap:16px;align-items:start}
.field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px;font-size:.9rem}
.input{padding:10px 12px;border:1px solid var(--border);border-radius:8px;background:#fff}
.check{display:flex;gap:8px;align-items:center;margin:8px 0;color:var(--text);font-size:.92rem}
.modules{margin:14px 0;border-top:1px solid var(--border);padding-top:12px;max-height:340px;overflow:auto}
.modules-head{display:flex;justify-content:space-between;margin-bottom:8px;font-weight:600}
.module{margin:6px 0}
.actions{display:flex;gap:10px;margin:16px 0;flex-wrap:wrap}
.small{font-size:.82rem}
.progress-meta{display:flex;justify-content:space-between;font-size:.9rem;margin-bottom:6px}
.progress-bar{height:10px;background:#e5e7eb;border-radius:999px;overflow:hidden}
.progress-fill{height:100%;background:linear-gradient(90deg,var(--primary),#60a5fa);transition:width .2s}
.result{margin-top:18px}
.result-top{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:6px}
.score-pill{display:inline-flex;gap:8px;align-items:center;font-weight:700;color:var(--primary)}
.summary{display:flex;gap:12px;margin:14px 0}
.sum{flex:1;padding:12px;border-radius:10px;text-align:center}.sum span{display:block;color:var(--muted);font-size:.8rem}.sum strong{font-size:1.3rem}
.sum.pass{background:#f0fdf4}.sum.fail{background:#fef2f2}.sum.warn{background:#fffbeb}
.table-wrap{overflow:auto}.table{width:100%;border-collapse:collapse}.table th,.table td{padding:10px 8px;border-bottom:1px solid var(--border);text-align:left;vertical-align:top}
.table th{color:var(--muted);font-size:.85rem}
@media (max-width:1000px){.layout{grid-template-columns:1fr}}
</style>
