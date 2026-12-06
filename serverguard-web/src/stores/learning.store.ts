import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
const KEY = 'serverguard-learning'
function load(){ try { return JSON.parse(localStorage.getItem(KEY)||'{}') } catch { return {} } }
function save(s:any){ localStorage.setItem(KEY, JSON.stringify(s)) }
export const useLearningStore = defineStore('learning', () => {
  const state = load()
  const completedLessons = ref<string[]>(state.completedLessons || [])
  const completedLabs = ref<string[]>(state.completedLabs || [])
  const lastLesson = ref<string>(state.lastLesson || '')
  function persist(){ save({ completedLessons: completedLessons.value, completedLabs: completedLabs.value, lastLesson: lastLesson.value }) }
  function toggleLesson(id: string){
    const i = completedLessons.value.indexOf(id)
    if (i>=0) completedLessons.value.splice(i,1); else completedLessons.value.push(id)
    persist()
  }
  function markLesson(id:string){ if(!completedLessons.value.includes(id)){ completedLessons.value.push(id); persist() } }
  function isLessonDone(id:string){ return completedLessons.value.includes(id) }
  function markLab(id:string){ if(!completedLabs.value.includes(id)){ completedLabs.value.push(id); persist() } }
  function isLabDone(id:string){ return completedLabs.value.includes(id) }
  function setLastLesson(id:string){ lastLesson.value=id; persist() }
  const lessonCount = computed(()=>completedLessons.value.length)
  const labCount = computed(()=>completedLabs.value.length)
  function resetProgress(){ completedLessons.value=[]; completedLabs.value=[]; lastLesson.value=''; persist() }
  return { completedLessons, completedLabs, lastLesson, toggleLesson, markLesson, isLessonDone, markLab, isLabDone, setLastLesson, lessonCount, labCount, resetProgress }
})
