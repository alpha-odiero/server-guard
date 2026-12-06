<script setup lang="ts">
defineProps<{ show: boolean; title: string }>()
defineEmits<{ (e: "close"): void }>()
</script>
<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="overlay"
      @click.self="$emit('close')"
    >
      <div class="modal card">
        <div class="modal-head">
          <h3>{{ title }}</h3>
          <button
            class="close"
            @click="$emit('close')"
          >
            ×
          </button>
        </div>
        <div class="modal-body">
          <slot />
        </div>
      </div>
    </div>
  </Teleport>
</template>
<style scoped>
.overlay{position:fixed;inset:0;background:rgba(15,23,42,.45);display:grid;place-items:center;padding:16px;z-index:60}
.modal{width:min(760px,100%);max-height:85vh;overflow:auto;padding:0}
.modal-head{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid var(--border)}
.modal-head h3{margin:0}
.close{border:0;background:transparent;font-size:1.5rem;cursor:pointer;color:var(--muted);line-height:1}
.modal-body{padding:16px}
</style>
