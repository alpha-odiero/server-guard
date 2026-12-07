import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export type Theme = 'dark' | 'light'

export const useAppStore = defineStore('app', () => {
  const theme = ref<Theme>('light')
  const sidebarCollapsed = ref(false)
  const mobileNavOpen = ref(false)
  const searchOpen = ref(false)

  function initTheme() {
    const saved = localStorage.getItem('sg-theme') as Theme | null
    if (saved === 'light' || saved === 'dark') {
      theme.value = saved
    } else {
      const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
      theme.value = prefersLight ? 'light' : 'dark'
    }
    applyTheme()
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme.value)
  }

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    localStorage.setItem('sg-theme', theme.value)
    applyTheme()
  }

  function setTheme(value: Theme) {
    theme.value = value
    localStorage.setItem('sg-theme', value)
    applyTheme()
  }

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
    localStorage.setItem('sg-sidebar-collapsed', String(sidebarCollapsed.value))
  }

  function initLayout() {
    const c = localStorage.getItem('sg-sidebar-collapsed')
    if (c === 'true') sidebarCollapsed.value = true
  }

  function openSearch() { searchOpen.value = true }
  function closeSearch() { searchOpen.value = false }

  // toast notifications
  type Toast = { id: number; type: 'success'|'error'|'warning'|'info'; message: string }
  const toasts = ref<Toast[]>([])
  let toastId = 1
  function pushToast(type: Toast['type'], message: string, ms = 3500) {
    const id = toastId++; toasts.value.push({ id, type, message })
    if (ms > 0) setTimeout(() => removeToast(id), ms)
  }
  function removeToast(id: number) { toasts.value = toasts.value.filter(t => t.id !== id) }

  // init layout early
  const c = typeof localStorage !== 'undefined' ? localStorage.getItem('sg-sidebar-collapsed') : null
  if (c === 'true') sidebarCollapsed.value = true

  return { theme, sidebarCollapsed, mobileNavOpen, searchOpen, toasts, initTheme, toggleTheme, setTheme, toggleSidebar, initLayout, openSearch, closeSearch, pushToast, removeToast }
})
