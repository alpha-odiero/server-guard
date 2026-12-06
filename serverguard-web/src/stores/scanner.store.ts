import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { ScanOptions, ScanProgress, ScanResult } from '@/types/security'
import { defaultScanOptions, runScanSimulation } from '@/services/scanner.service'

export const useScannerStore = defineStore('scanner', () => {
  const options = ref<ScanOptions>(defaultScanOptions())
  const isRunning = ref(false)
  const progress = ref<ScanProgress>({ current: 0, total: 0, module: '', checkTitle: '' })
  const result = ref<ScanResult | null>(null)

  async function run() {
    if (isRunning.value || options.value.modules.length === 0) return
    isRunning.value = true
    result.value = null
    progress.value = { current: 0, total: 0, module: '', checkTitle: 'Starting...' }
    try {
      result.value = await runScanSimulation(options.value, (p) => { progress.value = p })
    } finally {
      isRunning.value = false
    }
  }

  function reset() {
    if (isRunning.value) return
    options.value = defaultScanOptions()
    progress.value = { current: 0, total: 0, module: '', checkTitle: '' }
    result.value = null
  }

  const availableModules = [...new Set(defaultScanOptions().modules)]
  return { options, isRunning, progress, result, run, reset, availableModules }
})
