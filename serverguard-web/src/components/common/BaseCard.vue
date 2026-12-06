<script setup lang="ts">
withDefaults(defineProps<{ padding?: 'none' | 'sm' | 'md' | 'lg'; hover?: boolean }>(), { padding: 'md', hover: false })
</script>
<template>
  <div
    class="base-card"
    :class="['pad-' + padding, { hover }]"
  >
    <div
      v-if="$slots.header"
      class="card-header"
    >
      <slot name="header" />
    </div>
    <div class="card-body">
      <slot />
    </div>
    <div
      v-if="$slots.footer"
      class="card-footer"
    >
      <slot name="footer" />
    </div>
  </div>
</template>
<style scoped>
.base-card { background: var(--surface); color: var(--text); border: 1px solid var(--border); border-radius: 12px; min-width: 0; }
.base-card.hover { transition: box-shadow .12s ease, transform .12s ease; }
.base-card.hover:hover { box-shadow: var(--shadow); transform: translateY(-1px); }
.pad-none .card-body { padding: 0; }
.pad-sm .card-body { padding: 0.875rem; }
.pad-md .card-body { padding: 1.25rem; }
.pad-lg .card-body { padding: 1.5rem; }
.card-header { padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); }
.card-footer { padding: 0.875rem 1.25rem; border-top: 1px solid var(--border); background: var(--surface-2); border-radius: 0 0 12px 12px; }
</style>
