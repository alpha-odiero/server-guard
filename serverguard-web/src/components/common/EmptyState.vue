<script setup lang="ts">
defineProps<{ title: string; description?: string }>()
</script>
<template>
  <div class="empty">
    <div class="icon">
      <slot name="icon">
        □
      </slot>
    </div>
    <h3>{{ title }}</h3>
    <p
      v-if="description"
      class="muted"
    >
      {{ description }}
    </p>
    <slot />
  </div>
</template>
<style scoped>
.empty{padding:32px 16px;text-align:center;border:1px dashed var(--border);border-radius:12px;background:#fff}
.icon{font-size:1.6rem;color:var(--muted);margin-bottom:8px}
h3{margin:0 0 6px} p{margin:0}
</style>
