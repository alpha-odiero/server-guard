import { ref } from 'vue'
export type ToastType = 'success' | 'warning' | 'error' | 'info'
export interface Toast { id: number; type: ToastType; message: string }
const toasts = ref<Toast[]>([])
let nextId = 1
export function useNotifications() {
  function notify(message: string, type: ToastType = 'info', timeout = 3500) {
    const id = nextId++
    toasts.value.push({ id, type, message })
    if (timeout > 0) setTimeout(() => dismiss(id), timeout)
  }
  function dismiss(id: number) { toasts.value = toasts.value.filter(t => t.id !== id) }
  return { toasts, notify, dismiss, success: (m: string)=>notify(m,'success'), error: (m: string)=>notify(m,'error'), warning: (m: string)=>notify(m,'warning'), info: (m: string)=>notify(m,'info') }
}
