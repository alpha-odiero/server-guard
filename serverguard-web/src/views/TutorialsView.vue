<script setup lang="ts">
import { ref } from 'vue'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'
import { useTutorialsStore } from '@/stores/tutorials.store'
const store = useTutorialsStore()
const active = ref(store.tutorials[0])
</script>
<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h1>Tutorials</h1><p class="muted">
          Guided learning paths for Linux server security.
        </p>
      </div>
    </div>
    <div class="layout">
      <div class="list">
        <button
          v-for="t in store.tutorials"
          :key="t.id"
          class="item"
          :class="{active:active.id===t.id}"
          @click="active=t"
        >
          <div class="row">
            <strong>{{ t.title }}</strong><BaseBadge :variant="t.level==='Beginner'?'success':t.level==='Intermediate'?'info':'warning'">
              {{ t.level }}
            </BaseBadge>
          </div>
          <p class="muted small">
            {{ t.description }}
          </p>
          <div class="muted small">
            {{ t.duration }} • {{ t.completedSteps }}/{{ t.steps.length }} steps
          </div>
          <div class="bar">
            <div
              class="fill"
              :style="{width: (t.completedSteps/t.steps.length*100)+'%'}"
            />
          </div>
        </button>
      </div>
      <BaseCard>
        <template #header>
          <div class="row">
            <h3>{{ active.title }}</h3><BaseBadge variant="neutral">
              {{ active.category }}
            </BaseBadge>
          </div>
        </template>
        <p class="muted">
          {{ active.description }}
        </p>
        <p><strong>Level:</strong> {{ active.level }} &nbsp; <strong>Duration:</strong> {{ active.duration }}</p>
        <h4>Steps</h4>
        <ol class="steps">
          <li
            v-for="(s,i) in active.steps"
            :key="s"
            :class="{done:i < active.completedSteps}"
          >
            <span>{{ s }}</span>
            <BaseBadge
              v-if="i < active.completedSteps"
              variant="success"
            >
              done
            </BaseBadge>
          </li>
        </ol>
      </BaseCard>
    </div>
  </div>
</template>
<style scoped>
.page-head h1{margin:0 0 4px}.layout{display:grid;grid-template-columns:360px 1fr;gap:16px;align-items:start}
.list{display:flex;flex-direction:column;gap:10px}
.item{text-align:left;padding:14px;border:1px solid var(--border);background:#fff;border-radius:10px;cursor:pointer}
.item.active{border-color:#93c5fd;background:#f8fbff}
.row{display:flex;justify-content:space-between;gap:8px;align-items:center}
.small{font-size:.82rem} p{margin:6px 0}
.bar{height:8px;background:#e5e7eb;border-radius:999px;overflow:hidden;margin-top:8px}.fill{height:100%;background:var(--primary)}
.steps{padding-left:18px;margin:10px 0;display:flex;flex-direction:column;gap:10px}
.steps li{display:flex;justify-content:space-between;gap:10px;align-items:center;color:var(--muted)}
.steps li.done span{color:var(--text)}
@media (max-width:1000px){.layout{grid-template-columns:1fr}}
</style>
