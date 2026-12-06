<script setup lang="ts">
import { X, CheckCircle, AlertTriangle, Info, AlertCircle } from '@/utils/icons'
import { useAppStore } from '@/stores/app.store'
const app = useAppStore()
const icons: Record<string, any> = { success: CheckCircle, error: AlertCircle, warning: AlertTriangle, info: Info }
</script>
<template>
  <div class="toasts">
    <div
      v-for="t in app.toasts"
      :key="t.id"
      class="toast"
      :class="'t-' + t.type"
    >
      <component
        :is="icons[t.type]"
        :size="18"
      />
      <span class="msg">{{ t.message }}</span>
      <button
        class="close"
        @click="app.removeToast(t.id)"
      >
        <X :size="14" />
      </button>
    </div>
  </div>
</template>
<style scoped>
.toasts{position:fixed;right:16px;bottom:16px;display:flex;flex-direction:column;gap:10px;z-index:80}
.toast{display:flex;align-items:center;gap:10px;min-width:280px;max-width:420px;padding:12px 14px;border-radius:10px;color:#0f172a;background:#fff;border:1px solid var(--border);box-shadow:var(--shadow)}
.msg{flex:1;font-size:.9rem}
.close{border:0;background:transparent;color:inherit;cursor:pointer}
.t-success{border-color:#bbf7d0;background:#f0fdf4;color:#166534}
.t-error{border-color:#fecaca;background:#fef2f2;color:#991b1b}
.t-warning{border-color:#fde68a;background:#fffbeb;color:#92400e}
.t-info{border-color:#bfdbfe;background:#eff6ff;color:#1e40af}
</style>
