<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'success'|'warning'|'danger'|'info'|'neutral'|'critical'|'high'|'medium'|'low'; size?: 'sm'|'md' }>(), { variant: 'neutral', size: 'md' })
</script>
<template>
  <span
    class="badge"
    :class="['v-' + variant, 's-' + size]"
  ><slot /></span>
</template>
<style scoped>
.badge { display:inline-flex; align-items:center; gap:.35rem; border-radius:999px; font-weight:600; border:1px solid transparent; white-space:nowrap; }
.s-sm { font-size:.7rem; padding:.15rem .5rem; }
.s-md { font-size:.75rem; padding:.25rem .65rem; }
.v-success { color:#166534; background:#dcfce7; border-color:#bbf7d0; }
.v-warning,.v-medium { color:#92400e; background:#fef3c7; border-color:#fde68a; }
.v-danger,.v-critical { color:#991b1b; background:#fee2e2; border-color:#fecaca; }
.v-info { color:#1e40af; background:#dbeafe; border-color:#bfdbfe; }
.v-neutral,.v-low { color:#475569; background:#f1f5f9; border-color:#e2e8f0; }
.v-high { color:#c2410c; background:#ffedd5; border-color:#fed7aa; }
[data-theme="dark"] .v-neutral,[data-theme="dark"] .v-low { color:#cbd5e1; background:var(--surface-2); border-color:var(--border); }
</style>
