<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/app.store'
import { topNavItems } from '@/data/navigation'
import { Menu, Search, Sun, Moon, Github, X } from '@/utils/icons'
import GlobalSearch from '@/components/common/GlobalSearch.vue'
const emit = defineEmits<{ (e:'open-search'): void }>()
const route = useRoute()
const app = useAppStore()
const mobileOpen = ref(false)
watch(() => route.fullPath, () => { mobileOpen.value = false })
function isActive(to: string) { return to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(to + '/') }
</script>
<template>
  <header class="header">
    <div class="header-inner">
      <div class="header-left">
        <button
          class="icon-btn mobile-only"
          :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
          @click="mobileOpen=!mobileOpen"
        >
          <X
            v-if="mobileOpen"
            :size="20"
          />
          <Menu
            v-else
            :size="20"
          />
        </button>
        <RouterLink
          to="/"
          class="brand-link"
          aria-label="ServerGuard home"
        >
          <span class="brand-mark">SG</span>
          <span class="brand-name">ServerGuard</span>
        </RouterLink>
        <nav
          class="top-nav"
          aria-label="Primary navigation"
        >
          <RouterLink
            v-for="item in topNavItems"
            :key="item.to"
            :to="item.to"
            class="top-nav-link"
            :class="{ active: isActive(item.to) }"
          >
            {{ item.label }}
          </RouterLink>
        </nav>
      </div>
      <div class="header-right">
        <button
          class="search-trigger"
          aria-label="Open search (Ctrl+K)"
          @click="emit('open-search')"
        >
          <Search :size="16" /><span class="search-text">Search lessons, commands...</span><kbd>Ctrl K</kbd>
        </button>
        <a
          class="icon-btn desktop-only"
          href="https://github.com/alpha-odiero/server-guard"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Repository"
        ><Github :size="18" /></a>
        <button
          class="icon-btn"
          :aria-label="app.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="app.toggleTheme()"
        >
          <Sun
            v-if="app.theme === 'dark'"
            :size="18"
          /><Moon
            v-else
            :size="18"
          />
        </button>
      </div>
      <nav
        v-if="mobileOpen"
        class="mobile-nav"
        aria-label="Mobile navigation"
      >
        <RouterLink
          v-for="item in topNavItems"
          :key="item.to"
          :to="item.to"
          class="mobile-nav-link"
          :class="{ active: isActive(item.to) }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </div>
  </header>
  <GlobalSearch />
</template>
<style scoped>
.header { position:sticky; top:0; z-index:20; height:var(--header-height); display:flex; align-items:center; padding:0 22px; background:rgba(9,13,20,0.86); backdrop-filter:blur(10px); border-bottom:1px solid var(--border); }
.header-inner { width:100%; max-width:1480px; margin:0 auto; display:flex; align-items:center; justify-content:center; gap:24px; }
[data-theme="light"] .header { background:rgba(246,248,251,0.9); }
.header-left { display:flex; align-items:center; gap:12px; min-width:0; }
.brand-link { display:flex; align-items:center; gap:9px; color:var(--text); text-decoration:none; flex-shrink:0; }
.brand-mark { width:34px; height:34px; border-radius:8px; display:flex; align-items:center; justify-content:center; background:var(--primary-soft); color:var(--primary); border:1px solid rgba(34,197,94,.22); font-size:11px; font-weight:800; }
.brand-name { font-family:var(--font-heading); font-size:14px; font-weight:700; }
.top-nav { display:flex; align-items:center; gap:2px; min-width:0; overflow-x:auto; scrollbar-width:none; }
.top-nav::-webkit-scrollbar { display:none; }
.top-nav-link { color:var(--text-muted); text-decoration:none; font-size:12px; font-weight:600; white-space:nowrap; padding:8px 9px; border-radius:7px; border:1px solid transparent; }
.top-nav-link:hover { color:var(--text); background:var(--surface-2); }
.top-nav-link.active { color:var(--primary); background:var(--primary-soft); border-color:rgba(34,197,94,.18); }
.header-right { display:flex; align-items:center; gap:8px; }
.search-trigger { display:flex; align-items:center; gap:10px; height:38px; padding:0 12px; min-width:280px; background:var(--surface); border:1px solid var(--border); border-radius:8px; color:var(--text-muted); font-size:13px; cursor:pointer; }
.search-trigger:hover { border-color:var(--border-light); color:var(--text); }
.search-text { flex:1; text-align:left; }
.search-trigger kbd { font-family:var(--font-body); font-size:11px; padding:2px 6px; border-radius:5px; background:var(--surface-2); border:1px solid var(--border); color:var(--text-faint); }
.icon-btn { width:38px; height:38px; display:inline-flex; align-items:center; justify-content:center; background:transparent; border:1px solid transparent; border-radius:8px; color:var(--text-muted); cursor:pointer; }
.icon-btn:hover { background:var(--surface-2); border-color:var(--border); color:var(--text); }
.mobile-nav { display:none; }
.mobile-only { display:none; }
@media (max-width: 1180px) {
  .top-nav { display:none; }
  .mobile-only { display:inline-flex; }
  .mobile-nav { position:absolute; top:var(--header-height); left:0; right:0; display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; padding:10px 14px 14px; background:var(--bg-sidebar); border-bottom:1px solid var(--border); box-shadow:var(--shadow); max-height:calc(100vh - var(--header-height)); overflow-y:auto; }
  .mobile-nav-link { color:var(--text-muted); text-decoration:none; font-size:13px; font-weight:600; padding:10px 12px; border:1px solid var(--border); border-radius:8px; background:var(--surface); }
  .mobile-nav-link.active { color:var(--primary); border-color:rgba(34,197,94,.25); background:var(--primary-soft); }
}
@media (max-width: 1024px) { .desktop-only{display:none;} .search-text,.search-trigger kbd{display:none;} .search-trigger{min-width:38px; width:38px; padding:0; justify-content:center;} .header{padding:0 14px;} .brand-name{display:none;} }
@media (max-width: 600px) { .mobile-nav { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (max-width: 360px) {
  .header { padding:0 8px; }
  .header-inner { gap:8px; }
  .header-left,.header-right { gap:4px; }
  .icon-btn,.search-trigger { width:36px; min-width:36px; height:36px; }
  .mobile-nav { padding:8px; }
  .mobile-nav-link { padding:10px 8px; font-size:12px; }
}
</style>
