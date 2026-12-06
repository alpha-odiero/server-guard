<script setup lang="ts">
import BaseCard from '@/components/common/BaseCard.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'
import { useTheme } from '@/composables/useTheme'
const { theme, setTheme } = useTheme()
const appVersion = '0.1.0'
function clearLocal() { localStorage.clear(); location.reload() }
</script>
<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h1>Settings</h1><p class="muted">
          Local preferences for the demo app.
        </p>
      </div>
    </div>
    <div class="grid">
      <BaseCard>
        <template #header>
          <h3>Appearance</h3>
        </template>
        <p class="muted">
          Theme preference is stored locally in your browser.
        </p>
        <div class="row">
          <label class="check"><input
            type="radio"
            name="theme"
            value="light"
            :checked="theme==='light'"
            @change="setTheme('light')"
          > Light</label>
          <label class="check"><input
            type="radio"
            name="theme"
            value="dark"
            :checked="theme==='dark'"
            @change="setTheme('dark')"
          > Dark (basic)</label>
        </div>
      </BaseCard>
      <BaseCard>
        <template #header>
          <h3>About</h3>
        </template>
        <p>
          <strong>ServerGuard Web</strong> <BaseBadge variant="neutral">
            v{{ appVersion }}
          </BaseBadge>
        </p>
        <p class="muted">
          A defensive, educational dashboard for the ServerGuard Linux security auditing toolkit.
        </p>
        <p class="muted small">
          Data mode: <strong>Demo/sample only</strong>. No real servers are contacted.
        </p>
      </BaseCard>
      <BaseCard>
        <template #header>
          <h3>Local Data</h3>
        </template>
        <p class="muted">
          Clear locally stored preferences (theme/scan options).
        </p>
        <BaseButton
          variant="danger"
          @click="clearLocal"
        >
          Clear local data
        </BaseButton>
      </BaseCard>
    </div>
  </div>
</template>
<style scoped>
.page-head h1{margin:0 0 4px}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.row{display:flex;gap:16px;margin-top:10px;flex-wrap:wrap}
.check{display:flex;gap:8px;align-items:center}
.small{font-size:.85rem}
@media (max-width:800px){.grid{grid-template-columns:1fr}}
</style>
