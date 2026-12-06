<script setup lang="ts">
withDefaults(defineProps<{ lines?: number; height?: string }>(), { lines: 3, height: '14px' })
</script>
<template>
  <div
    class="loading-state"
    aria-busy="true"
    aria-live="polite"
  >
    <div
      v-for="n in lines"
      :key="n"
      class="skeleton"
      :style="{ height, width: n === lines ? '65%' : '100%' }"
    />
  </div>
</template>
<style scoped>
.loading-state { display:flex; flex-direction:column; gap:.75rem; }
.skeleton { background: linear-gradient(90deg, var(--surface-3) 25%, var(--surface-2) 37%, var(--surface-3) 63%); background-size:400% 100%; border-radius:6px; animation: shimmer 1.2s ease-in-out infinite; }
@keyframes shimmer { 0%{background-position:100% 0} 100%{background-position:0 0} }
</style>
