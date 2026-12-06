import { describe, it, expect } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useScannerStore } from '@/stores/scanner.store'

describe('scanner store', () => {
  it('has default options', () => {
    setActivePinia(createPinia())
    const store = useScannerStore()
    expect(store.options.safeMode).toBe(true)
    expect(store.options.modules.length).toBeGreaterThan(0)
  })
})
