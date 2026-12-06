<script setup lang="ts">
import { ref } from 'vue'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'
import { cpuSeries, memorySeries, networkSeries } from '@/data/dashboard'

const tab = ref<'cpu'|'memory'|'network'>('cpu')
function max(vals:number[]){ return Math.max(...vals,1) }
</script>
<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h1>Monitoring</h1><p class="muted">
          Example monitoring views (sample data). Real monitoring would come from a Linux agent/API.
        </p>
      </div><BaseBadge variant="info">
        Sample data
      </BaseBadge>
    </div>
    <div class="tabs">
      <button
        :class="['tab', {active:tab==='cpu'}]"
        @click="tab='cpu'"
      >
        CPU
      </button>
      <button
        :class="['tab', {active:tab==='memory'}]"
        @click="tab='memory'"
      >
        Memory
      </button>
      <button
        :class="['tab', {active:tab==='network'}]"
        @click="tab='network'"
      >
        Network
      </button>
    </div>

    <BaseCard v-if="tab==='cpu'">
      <template #header>
        <h3>CPU Usage (%)</h3>
      </template>
      <div class="bars">
        <div
          v-for="p in cpuSeries"
          :key="p.label"
          class="bar-row"
        >
          <span class="label">{{ p.label }}</span>
          <div class="bar-track">
            <div
              class="bar-fill"
              :style="{width:p.value+'%'}"
            />
          </div>
          <span class="val">{{ p.value }}%</span>
        </div>
      </div>
    </BaseCard>

    <BaseCard v-if="tab==='memory'">
      <template #header>
        <h3>Memory Usage (GB)</h3>
      </template>
      <div class="bars">
        <div
          v-for="p in memorySeries"
          :key="p.label"
          class="bar-row"
        >
          <span class="label">{{ p.label }}</span>
          <div class="bar-track">
            <div
              class="bar-fill mem"
              :style="{width:(p.value/max(memorySeries.map(x=>x.value))*100)+'%'}"
            />
          </div>
          <span class="val">{{ p.value }} GB</span>
        </div>
      </div>
    </BaseCard>

    <BaseCard v-if="tab==='network'">
      <template #header>
        <h3>Network Traffic (Mbps)</h3>
      </template>
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Time</th><th>Inbound</th><th>Outbound</th></tr></thead>
          <tbody>
            <tr
              v-for="p in networkSeries"
              :key="p.label"
            >
              <td>{{ p.label }}</td><td>{{ p.inbound }}</td><td>{{ p.outbound }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </BaseCard>
  </div>
</template>
<style scoped>
.page-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap}
.page-head h1{margin:0 0 4px}
.tabs{display:flex;gap:8px}
.tab{padding:9px 14px;border:1px solid var(--border);background:#fff;border-radius:8px;cursor:pointer;font-weight:600;color:var(--muted)}
.tab.active{background:#eff6ff;color:var(--primary);border-color:#bfdbfe}
.bars{display:flex;flex-direction:column;gap:10px}
.bar-row{display:grid;grid-template-columns:60px 1fr 70px;gap:10px;align-items:center}
.label{color:var(--muted);font-size:.85rem}.val{font-size:.85rem;text-align:right}
.bar-track{height:12px;background:#e5e7eb;border-radius:999px;overflow:hidden}
.bar-fill{height:100%;background:linear-gradient(90deg,#2563eb,#60a5fa);border-radius:999px}
.bar-fill.mem{background:linear-gradient(90deg,#0f766e,#34d399)}
.table{width:100%;border-collapse:collapse}.table th,.table td{padding:10px 8px;border-bottom:1px solid var(--border);text-align:left}
.table th{color:var(--muted);font-size:.85rem}
@media (max-width:640px){.bar-row{grid-template-columns:50px 1fr 56px}}
</style>
