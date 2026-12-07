import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { QuizResult } from '@/types/academy'

const KEY = 'serverguard-learning'

type StoredState = {
  completedLessons?: string[]
  completedLabs?: string[]
  lastLesson?: string
  bookmarks?: string[]
  notes?: Record<string, string>
  quizResults?: QuizResult[]
}

function load(): StoredState {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') as StoredState
  } catch {
    return {}
  }
}

function save(state: StoredState) {
  localStorage.setItem(KEY, JSON.stringify(state))
}

export const useLearningStore = defineStore('learning', () => {
  const state = load()
  const completedLessons = ref<string[]>(state.completedLessons || [])
  const completedLabs = ref<string[]>(state.completedLabs || [])
  const lastLesson = ref<string>(state.lastLesson || '')
  const bookmarks = ref<string[]>(state.bookmarks || [])
  const notes = ref<Record<string, string>>(state.notes || {})
  const quizResults = ref<QuizResult[]>(state.quizResults || [])

  function persist() {
    save({
      completedLessons: completedLessons.value,
      completedLabs: completedLabs.value,
      lastLesson: lastLesson.value,
      bookmarks: bookmarks.value,
      notes: notes.value,
      quizResults: quizResults.value,
    })
  }

  function toggleLesson(id: string) {
    const i = completedLessons.value.indexOf(id)
    if (i >= 0) completedLessons.value.splice(i, 1)
    else completedLessons.value.push(id)
    persist()
  }

  function markLesson(id: string) {
    if (!completedLessons.value.includes(id)) {
      completedLessons.value.push(id)
      persist()
    }
  }

  function isLessonDone(id: string) {
    return completedLessons.value.includes(id)
  }

  function markLab(id: string) {
    if (!completedLabs.value.includes(id)) {
      completedLabs.value.push(id)
      persist()
    }
  }

  function isLabDone(id: string) {
    return completedLabs.value.includes(id)
  }

  function setLastLesson(id: string) {
    lastLesson.value = id
    persist()
  }

  function toggleBookmark(id: string) {
    const i = bookmarks.value.indexOf(id)
    if (i >= 0) bookmarks.value.splice(i, 1)
    else bookmarks.value.push(id)
    persist()
  }

  function isBookmarked(id: string) {
    return bookmarks.value.includes(id)
  }

  function setNote(id: string, note: string) {
    if (note.trim()) notes.value[id] = note
    else delete notes.value[id]
    persist()
  }

  function getNote(id: string) {
    return notes.value[id] || ''
  }

  function recordQuizResult(result: QuizResult) {
    const i = quizResults.value.findIndex((item) => item.assessmentId === result.assessmentId)
    if (i >= 0) quizResults.value[i] = result
    else quizResults.value.push(result)
    persist()
  }

  function bestQuizResult(id: string) {
    return quizResults.value.filter((item) => item.assessmentId === id).sort((a, b) => b.score - a.score)[0]
  }

  const lessonCount = computed(() => completedLessons.value.length)
  const labCount = computed(() => completedLabs.value.length)
  const bookmarkCount = computed(() => bookmarks.value.length)
  const passedAssessmentCount = computed(() => new Set(quizResults.value.filter((item) => item.passed).map((item) => item.assessmentId)).size)

  function resetProgress() {
    completedLessons.value = []
    completedLabs.value = []
    lastLesson.value = ''
    bookmarks.value = []
    notes.value = {}
    quizResults.value = []
    persist()
  }

  return {
    completedLessons,
    completedLabs,
    lastLesson,
    bookmarks,
    notes,
    quizResults,
    toggleLesson,
    markLesson,
    isLessonDone,
    markLab,
    isLabDone,
    setLastLesson,
    toggleBookmark,
    isBookmarked,
    setNote,
    getNote,
    recordQuizResult,
    bestQuizResult,
    lessonCount,
    labCount,
    bookmarkCount,
    passedAssessmentCount,
    resetProgress,
  }
})
