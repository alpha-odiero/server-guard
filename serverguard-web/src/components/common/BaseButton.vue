<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  block?: boolean
}>(), { variant: 'secondary', size: 'md', type: 'button', disabled: false, loading: false, block: false })
</script>
<template>
  <button
    :type="type"
    class="btn"
    :class="['btn-' + variant, 'btn-' + size, { 'btn-block': block, 'is-loading': loading }]"
    :disabled="disabled || loading"
  >
    <span
      v-if="loading"
      class="btn-spinner"
      aria-hidden="true"
    />
    <span
      class="btn-content"
      :class="{ invisible: loading }"
    ><slot /></span>
  </button>
</template>
<style scoped>
.btn { display:inline-flex; align-items:center; justify-content:center; gap:.5rem; border-radius:8px; font-weight:600; border:1px solid transparent; transition:background-color .15s,border-color .15s,color .15s; white-space:nowrap; position:relative; cursor:pointer; }
.btn:disabled { opacity:.55; cursor:not-allowed; }
.btn-sm { padding:.4rem .75rem; font-size:.82rem; }
.btn-md { padding:.6rem 1rem; font-size:.88rem; }
.btn-lg { padding:.75rem 1.25rem; font-size:.95rem; }
.btn-block { width:100%; }
.btn-primary { background: var(--primary); color:#fff; }
.btn-primary:hover:not(:disabled) { filter: brightness(.95); }
.btn-secondary { background:#fff; color:var(--text); border-color:var(--border); }
.btn-secondary:hover:not(:disabled) { background:#f8fafc; }
.btn-ghost { background:transparent; color:var(--muted); }
.btn-ghost:hover:not(:disabled) { background:#f8fafc; color:var(--text); }
.btn-danger { background:#fee2e2; color:#991b1b; border-color:#fecaca; }
.btn-spinner { position:absolute; width:16px; height:16px; border:2px solid rgba(0,0,0,.15); border-top-color:currentColor; border-radius:50%; animation:spin .7s linear infinite; }
.invisible { visibility:hidden; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
