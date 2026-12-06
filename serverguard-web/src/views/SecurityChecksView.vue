<script setup lang="ts">
import { ref, computed } from 'vue'
import BaseBadge from '@/components/common/BaseBadge.vue'
import BaseModal from '@/components/common/BaseModal.vue'
import { securityChecks } from '@/data/securityChecks'
import type { SecurityCheck } from '@/types/security'

const q = ref('')
const category = ref('All')
const selected = ref<SecurityCheck | null>(null)
const categories = ['All', ...new Set(securityChecks.map(c => c.categoryLabel))]
const filtered = computed(() => securityChecks.filter(c =>
  (category.value === 'All' || c.categoryLabel === category.value) &&
  (!q.value || (c.name + c.description + c.id + c.command).toLowerCase().includes(q.value.toLowerCase()))
))
function sevVariant(sev: string){ return sev==='critical'?'danger':sev==='high'?'warning':sev==='medium'?'info':'neutral' }
</script>
<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h1>Security Checks</h1><p class="muted">
          What ServerGuard checks, why it matters, and how to fix issues.
        </p>
      </div>
    </div>
    <div class="filters">
      <input
        v-model="q"
        class="input"
        placeholder="Search checks..."
      >
      <select
        v-model="category"
        class="input select"
      >
        <option
          v-for="c in categories"
          :key="c"
          :value="c"
        >
          {{ c }}
        </option>
      </select>
    </div>
    <div class="grid">
      <button
        v-for="c in filtered"
        :key="c.id"
        class="check-card"
        @click="selected=c"
      >
        <div class="check-top">
          <span class="check-id">{{ c.id }}</span><BaseBadge :variant="sevVariant(c.riskLevel)">
            {{ c.riskLevel }}
          </BaseBadge>
        </div>
        <h3>{{ c.name }}</h3>
        <p class="muted">
          {{ c.description }}
        </p>
        <div class="check-meta">
          <BaseBadge variant="neutral">
            {{ c.categoryLabel }}
          </BaseBadge><span class="muted small">{{ c.command }}</span>
        </div>
      </button>
    </div>

    <BaseModal
      :show="!!selected"
      :title="selected?.name || ''"
      @close="selected=null"
    >
      <template v-if="selected">
        <div class="meta-row">
          <BaseBadge variant="neutral">
            {{ selected.id }}
          </BaseBadge>
          <BaseBadge :variant="sevVariant(selected.riskLevel)">
            {{ selected.riskLevel }}
          </BaseBadge>
          <BaseBadge variant="info">
            {{ selected.categoryLabel }}
          </BaseBadge>
        </div>
        <p>{{ selected.description }}</p>
        <h4>What it examines</h4><p class="muted">
          {{ selected.whatItExamines }}
        </p>
        <h4>Why it matters</h4><p class="muted">
          {{ selected.whyItMatters }}
        </p>
        <h4>Secure example</h4><p class="evidence">
          {{ selected.secureExample }}
        </p>
        <h4>Insecure example</h4><p class="evidence bad">
          {{ selected.insecureExample }}
        </p>
        <h4>Remediation</h4><p class="muted">
          {{ selected.remediation }}
        </p>
        <h4>Command</h4><p class="evidence">
          <code>{{ selected.command }}</code>
        </p>
      </template>
    </BaseModal>
  </div>
</template>
<style scoped>
.page-head h1{margin:0 0 4px}
.filters{display:flex;gap:12px;flex-wrap:wrap}
.input{padding:10px 12px;border:1px solid var(--border);border-radius:8px;background:#fff;min-width:220px}
.select{min-width:180px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.check-card{text-align:left;background:#fff;border:1px solid var(--border);border-radius:12px;padding:16px;cursor:pointer}
.check-card:hover{box-shadow:var(--shadow);border-color:#bfdbfe}
.check-top{display:flex;justify-content:space-between;gap:8px;align-items:center;margin-bottom:8px}
.check-id{font-size:.75rem;color:var(--muted);font-weight:700}
.check-card h3{margin:0 0 8px;font-size:1rem}.check-card p{margin:0 0 12px;font-size:.9rem}
.check-meta{display:flex;justify-content:space-between;align-items:center;gap:8px}
.small{font-size:.75rem;max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.meta-row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
h4{margin:14px 0 6px}
.evidence{background:#f8fafc;border:1px solid var(--border);padding:10px;border-radius:8px;font-family:ui-monospace,Consolas,monospace;font-size:.85rem}
.evidence.bad{background:#fef2f2;border-color:#fecaca}
@media (max-width:1000px){.grid{grid-template-columns:1fr 1fr}}
@media (max-width:640px){.grid{grid-template-columns:1fr}.input,.select{width:100%}}
</style>
