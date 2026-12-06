<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
<template>
  <div class="notfound">
    <h1>404</h1>
    <p class="muted">
      Page not found.
    </p>
    <RouterLink
      class="btn btn-primary"
      to="/"
    >Go home</RouterLink>
  </div>
</template>
<style scoped>
.notfound{min-height:50vh;display:grid;place-items:center;align-content:center;gap:10px;text-align:center}
h1{font-size:3rem;margin:0;color:var(--primary)}
</style>
