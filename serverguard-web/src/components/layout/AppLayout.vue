<script setup lang="ts">
import AppHeader from './AppHeader.vue'
import ToastNotification from '@/components/common/ToastNotification.vue'
import { useAppStore } from '@/stores/app.store'
const app = useAppStore()
</script>
<template>
  <div class="app-shell">
    <div class="shell-main">
      <AppHeader @open-search="app.openSearch()" />
      <main
        id="main-content"
        class="shell-content"
      >
        <router-view />
      </main>
      <footer class="shell-footer">
        <span>ServerGuard — educational Linux security platform.</span>
      </footer>
    </div>
    <ToastNotification />
  </div>
</template>
<style scoped>
.app-shell{min-height:100vh}
.shell-main{min-width:0;display:flex;flex-direction:column;min-height:100vh}
.shell-content{width:100%;max-width:1480px;margin:0 auto;padding:28px 28px 40px;flex:1}
.shell-footer{padding:16px 28px;border-top:1px solid var(--border);display:flex;justify-content:center;text-align:center;font-size:12px;color:var(--text-faint)}
@media (max-width:1024px){
  .shell-content{padding:18px 14px 28px}
  .shell-footer{padding:14px}
}
@media (max-width:600px){
  .shell-content{padding:16px 12px 24px}
}
</style>
