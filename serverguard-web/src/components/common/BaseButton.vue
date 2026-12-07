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
.btn { display:inline-flex; align-items:center; justify-content:center; gap:.5rem; border-radius:4px; font-weight:700; border:1px solid transparent; transition:background-color .15s,border-color .15s,color .15s; white-space:nowrap; position:relative; cursor:pointer; }
.btn:disabled { opacity:.55; cursor:not-allowed; }
.btn-sm { padding:.45rem .8rem; font-size:.82rem; }
.btn-md { padding:.65rem 1.1rem; font-size:.9rem; }
.btn-lg { padding:.8rem 1.35rem; font-size:.98rem; }
.btn-block { width:100%; }
.btn-primary { background: #00BCEB; color:#062B35; border-color:#00BCEB; }
.btn-primary:hover:not(:disabled) { background:#009BC2; border-color:#009BC2; }
.btn-secondary { background:#fff; color:#007EA8; border-color:#00BCEB; }
.btn-secondary:hover:not(:disabled) { background:#E7F6FB; }
.btn-ghost { background:transparent; color:#58595B; }
.btn-ghost:hover:not(:disabled) { background:#F4F7FA; color:#0D274D; }
.btn-danger { background:#DC2626; color:#fff; border-color:#DC2626; }
.btn-spinner { position:absolute; width:16px; height:16px; border:2px solid rgba(0,0,0,.15); border-top-color:currentColor; border-radius:50%; animation:spin .7s linear infinite; }
.invisible { visibility:hidden; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
