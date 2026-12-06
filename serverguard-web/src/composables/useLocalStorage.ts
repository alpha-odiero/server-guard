import { ref, watch } from 'vue'
export function useLocalStorage<T>(key: string, defaultValue: T) {
  const stored = localStorage.getItem(key)
  let initial = defaultValue
  if (stored !== null) {
    try { initial = JSON.parse(stored) as T } catch { initial = defaultValue }
  }
  const state = ref<T>(initial) as { value: T }
  watch(state, (val) => { localStorage.setItem(key, JSON.stringify(val)) }, { deep: true })
  return state
}
