<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/app.store'
import { mainNav } from '@/data/navigation'
import { Menu, Search, X, ChevronDown, ChevronRight } from '@/utils/icons'
import GlobalSearch from '@/components/common/GlobalSearch.vue'

defineEmits<{ (e: 'open-search'): void }>()
const route = useRoute()
const app = useAppStore()
const mobileOpen = ref(false)
const openDesktop = ref<string | null>(null)
const openMobileGroup = ref<string | null>(null)
const headerEl = ref<HTMLElement | null>(null)

watch(() => route.fullPath, () => { mobileOpen.value = false; openDesktop.value = null; openMobileGroup.value = null })
function isActive(to?: string) { if (!to) return false; return to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(to + '/') }
function groupActive(label: string) {
  const g = mainNav.find(n => n.label === label)
  if (!g) return false
  if (g.to) return isActive(g.to)
  return (g.items || []).some(i => isActive(i.to))
}
function toggleDesktop(label: string) { openDesktop.value = openDesktop.value === label ? null : label }
function onDocClick(e: MouseEvent) { if (headerEl.value && !headerEl.value.contains(e.target as Node)) openDesktop.value = null }
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') { openDesktop.value = null; mobileOpen.value = false } }
onMounted(() => { document.addEventListener('click', onDocClick); document.addEventListener('keydown', onKey) })
onBeforeUnmount(() => { document.removeEventListener('click', onDocClick); document.removeEventListener('keydown', onKey) })
</script>
<template>
  <header
    ref="headerEl"
    class="header"
  >
    <div class="utility-bar">
      <div class="utility-inner">
        <span class="utility-note">ServerGuard Learning Platform — free, practical Linux security education</span>
        <div class="utility-actions">
          <button
            class="utility-link"
            aria-label="Open search"
            @click="$emit('open-search')"
          >
            <Search :size="14" /><span>Search</span>
          </button>
          <RouterLink
            class="utility-link"
            to="/about"
          >About</RouterLink>
        </div>
      </div>
    </div>
    <div class="main-bar">
      <div class="main-inner">
        <RouterLink
          to="/"
          class="brand"
          aria-label="ServerGuard home"
        >
          <span
            class="brand-mark"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
            ><path
              d="M12 2l7 3v5c0 5-3 7.5-7 9-4-1.5-7-4-7-9V5l7-3Z"
              stroke="currentColor"
              stroke-width="1.7"
            /><path
              d="m9 12 2 2 4-5"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            /></svg>
          </span>
          <span class="brand-wordmark">Server<span class="brand-accent">Guard</span></span>
        </RouterLink>

        <nav
          class="desktop-nav"
          aria-label="Primary navigation"
        >
          <div
            v-for="item in mainNav"
            :key="item.label"
            class="nav-item"
            :class="{open: openDesktop===item.label}"
          >
            <RouterLink
              v-if="!item.items"
              :to="item.to!"
              class="nav-link"
              :class="{active: isActive(item.to)}"
            >
              {{ item.label }}
            </RouterLink>
            <button
              v-else
              class="nav-link nav-button"
              :class="{active: groupActive(item.label)}"
              :aria-expanded="openDesktop===item.label ? 'true' : 'false'"
              aria-haspopup="true"
              @click="toggleDesktop(item.label)"
            >
              <span>{{ item.label }}</span>
              <ChevronDown
                :size="16"
                class="chev"
              />
            </button>

            <div
              v-if="item.items"
              class="dropdown"
              :class="{wide: item.featured}"
            >
              <div class="dropdown-inner">
                <div class="dropdown-links">
                  <p class="dropdown-heading">
                    {{ item.label }}
                  </p>
                  <div class="dropdown-grid">
                    <RouterLink
                      v-for="child in item.items"
                      :key="child.to + child.label"
                      :to="child.to"
                      class="dropdown-link"
                      @click="openDesktop=null"
                    >
                      <span class="dropdown-link-title">{{ child.label }}</span>
                      <span class="dropdown-link-desc">{{ child.description }}</span>
                    </RouterLink>
                  </div>
                </div>
                <div
                  v-if="item.featured"
                  class="dropdown-feature"
                >
                  <p class="feature-eyebrow">
                    Get started
                  </p>
                  <h3>{{ item.featured.title }}</h3>
                  <p>{{ item.featured.description }}</p>
                  <RouterLink
                    :to="item.featured.to"
                    class="feature-cta"
                    @click="openDesktop=null"
                  >{{ item.featured.cta }} <ChevronRight :size="16" /></RouterLink>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div class="header-actions">
          <button
            class="search-btn"
            aria-label="Open search"
            @click="$emit('open-search')"
          >
            <Search :size="20" />
          </button>
          <RouterLink
            class="cta-btn"
            to="/start"
          >Start Learning</RouterLink>
          <button
            class="mobile-toggle"
            :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
            :aria-expanded="mobileOpen ? 'true':'false'"
            @click="mobileOpen=!mobileOpen"
          >
            <X
              v-if="mobileOpen"
              :size="24"
            />
            <Menu
              v-else
              :size="24"
            />
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="mobileOpen"
      class="mobile-nav"
      aria-label="Mobile navigation"
    >
      <div class="mobile-nav-inner">
        <div class="mobile-search-row">
          <button
            class="mobile-search"
            @click="$emit('open-search'); mobileOpen=false"
          >
            <Search :size="18" /><span>Search lessons and docs</span>
          </button>
        </div>
        <div
          v-for="item in mainNav"
          :key="item.label"
          class="mobile-group"
        >
          <RouterLink
            v-if="!item.items"
            :to="item.to!"
            class="mobile-toplink"
            :class="{active: isActive(item.to)}"
          >{{ item.label }}</RouterLink>
          <template v-else>
            <button
              class="mobile-toplink mobile-expand"
              :class="{active: groupActive(item.label)}"
              :aria-expanded="openMobileGroup===item.label?'true':'false'"
              @click="openMobileGroup = openMobileGroup===item.label ? null : item.label"
            >
              <span>{{ item.label }}</span><ChevronDown
                :size="18"
                class="chev"
                :class="{rot: openMobileGroup===item.label}"
              />
            </button>
            <div
              v-if="openMobileGroup===item.label"
              class="mobile-sub"
            >
              <RouterLink
                v-for="child in item.items"
                :key="child.to+child.label"
                :to="child.to"
                class="mobile-sublink"
              >
                <span class="mobile-sublink-title">{{ child.label }}</span>
                <span class="mobile-sublink-desc">{{ child.description }}</span>
              </RouterLink>
            </div>
          </template>
        </div>
        <RouterLink
          class="mobile-cta"
          to="/start"
        >Start Learning</RouterLink>
      </div>
    </div>
  </header>
  <GlobalSearch />
</template>
<style scoped>
.header{position:sticky;top:0;z-index:100;background:#fff;border-bottom:1px solid var(--color-border);font-family:var(--font-body)}
.utility-bar{background:#F4F7FA;border-bottom:1px solid #E5E9EE;color:#58595B;font-size:13px}
.utility-inner,.main-inner{max-width:1320px;margin:0 auto;padding:0 24px}
.utility-inner{min-height:40px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.utility-note{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.utility-actions{display:flex;align-items:center;gap:18px}
.utility-link{display:inline-flex;align-items:center;gap:6px;color:#58595B;text-decoration:none;font-size:13px;font-weight:600;background:none;border:0;padding:0;cursor:pointer}
.utility-link:hover{color:#007EA8;text-decoration:underline;text-underline-offset:3px}
.main-bar{background:#fff}
.main-inner{min-height:76px;display:flex;align-items:center;justify-content:space-between;gap:24px}
.brand{display:inline-flex;align-items:center;gap:12px;text-decoration:none;color:var(--color-secondary);flex-shrink:0}
.brand-mark{width:42px;height:42px;border-radius:4px;background:var(--color-secondary);color:var(--color-primary);display:flex;align-items:center;justify-content:center}
.brand-wordmark{font-size:1.7rem;font-weight:700;letter-spacing:-.01em;color:#0D274D;line-height:1}
.brand-accent{color:#007EA8}
.desktop-nav{display:flex;align-items:stretch;gap:2px;align-self:stretch}
.nav-item{position:relative;display:flex;align-items:stretch}
.nav-link{display:inline-flex;align-items:center;gap:6px;padding:0 14px;color:#1B1C1D;text-decoration:none;font-size:15px;font-weight:600;border:0;border-bottom:3px solid transparent;background:transparent;cursor:pointer;white-space:nowrap}
.nav-link:hover{color:#007EA8;border-bottom-color:#00BCEB}
.nav-link.active{color:#007EA8;border-bottom-color:#00BCEB}
.nav-button{font:inherit}
.chev{transition:transform .18s ease;color:#58595B}
.nav-item.open .chev{transform:rotate(180deg)}
.dropdown{position:absolute;top:100%;left:0;background:#fff;border:1px solid #D8DDE3;border-top:3px solid #00BCEB;box-shadow:0 10px 28px rgba(13,39,77,.12);min-width:360px;display:none}
.nav-item.open .dropdown{display:block}
.dropdown.wide{min-width:760px}
.nav-item:nth-last-child(-n+2) .dropdown{right:0;left:auto}
.dropdown-inner{display:grid;grid-template-columns:1fr;gap:0}
.dropdown.wide .dropdown-inner{grid-template-columns:minmax(0,1fr) 280px}
.dropdown-links{padding:24px}
.dropdown-heading{margin:0 0 14px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#58595B}
.dropdown-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 24px}
.dropdown-link{display:block;padding:10px 0;text-decoration:none;border-bottom:1px solid #EDF1F5}
.dropdown-link:hover .dropdown-link-title{color:#007EA8;text-decoration:underline;text-underline-offset:3px}
.dropdown-link-title{display:block;font-size:15px;font-weight:700;color:#1B1C1D;line-height:1.35}
.dropdown-link-desc{display:block;font-size:13px;color:#67696B;line-height:1.55;margin-top:4px}
.dropdown-feature{background:#F4F7FA;padding:28px 24px;border-left:1px solid #E5E9EE;display:flex;flex-direction:column;justify-content:center}
.feature-eyebrow{margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#007EA8}
.dropdown-feature h3{margin:0 0 10px;font-size:1.35rem;line-height:1.25;color:#0D274D}
.dropdown-feature p{margin:0 0 18px;color:#58595B;line-height:1.7;font-size:15px}
.feature-cta{display:inline-flex;align-items:center;gap:8px;color:#007EA8;font-weight:700;text-decoration:none;font-size:15px}
.feature-cta:hover{text-decoration:underline;text-underline-offset:3px}
.header-actions{display:flex;align-items:center;gap:14px;margin-left:auto}
.search-btn{width:42px;height:42px;display:inline-flex;align-items:center;justify-content:center;border:1px solid transparent;background:transparent;color:#1B1C1D;border-radius:4px;cursor:pointer}
.search-btn:hover{color:#007EA8;background:#F4F7FA}
.cta-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 22px;background:#00BCEB;color:#062B35;font-size:15px;font-weight:700;text-decoration:none;border-radius:4px;border:1px solid #00BCEB;white-space:nowrap;transition:background-color .18s ease,border-color .18s ease}
.cta-btn:hover{background:#00A9D4;border-color:#00A9D4}
.mobile-toggle{display:none;width:44px;height:44px;border:1px solid #D8DDE3;background:#fff;color:#1B1C1D;border-radius:4px;align-items:center;justify-content:center;cursor:pointer}
.mobile-nav{display:none}
@media (max-width:1180px){
  .desktop-nav,.utility-bar,.cta-btn{display:none}
  .mobile-toggle{display:inline-flex}
  .main-inner{min-height:72px;padding:0 16px}
  .mobile-nav{display:block;border-top:1px solid #D8DDE3;background:#fff;max-height:calc(100vh - 72px);overflow-y:auto}
  .mobile-nav-inner{padding:12px 16px 20px}
  .mobile-search-row{padding:8px 0 12px;border-bottom:1px solid #E7EBF0;margin-bottom:4px}
  .mobile-search{width:100%;display:flex;align-items:center;gap:10px;padding:12px 14px;border:1px solid #D8DDE3;border-radius:4px;background:#F7F9FB;color:#58595B;font-size:15px;cursor:pointer}
  .mobile-group{border-bottom:1px solid #E7EBF0}
  .mobile-toplink{display:flex;align-items:center;justify-content:space-between;width:100%;padding:16px 0;color:#1B1C1D;text-decoration:none;font-size:17px;font-weight:700;background:none;border:0;text-align:left}
  .mobile-toplink.active{color:#007EA8}
  .mobile-expand .chev.rot{transform:rotate(180deg)}
  .mobile-sub{padding:0 0 14px 4px}
  .mobile-sublink{display:block;padding:12px 0 12px 14px;border-left:2px solid #E7EBF0;text-decoration:none}
  .mobile-sublink:hover{border-left-color:#00BCEB}
  .mobile-sublink-title{display:block;color:#1B1C1D;font-size:15px;font-weight:600}
  .mobile-sublink-desc{display:block;color:#67696B;font-size:13px;line-height:1.55;margin-top:3px}
  .mobile-cta{display:flex;align-items:center;justify-content:center;margin-top:18px;min-height:48px;background:#00BCEB;color:#062B35;font-weight:700;text-decoration:none;border-radius:4px}
}
@media (max-width:520px){.brand-wordmark{font-size:1.45rem}.brand-mark{width:38px;height:38px}}
</style>
