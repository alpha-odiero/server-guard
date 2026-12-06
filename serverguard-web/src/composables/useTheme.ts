import { computed } from 'vue'
import { useAppStore } from '@/stores/app.store'
export function useTheme() {
  const app = useAppStore()
  const isDark = computed(() => app.theme === 'dark')
  return { theme: computed(() => app.theme), isDark, toggleTheme: app.toggleTheme, setTheme: app.setTheme }
}
