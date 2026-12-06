import { defineStore } from 'pinia'
import { computed } from 'vue'
import { tutorials as tutorialData } from '@/data/tutorials'

export const useTutorialsStore = defineStore('tutorials', () => {
  const tutorials = computed(() => tutorialData)
  return { tutorials }
})
