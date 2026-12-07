<script setup lang="ts">
import { computed, nextTick, ref, watch, type Component } from 'vue'
import { useRouter } from 'vue-router'
import { Search, X, BookOpen, ShieldCheck, Terminal, GraduationCap, Library, Video, Award, Folder } from '@/utils/icons'
import { useAppStore } from '@/stores/app.store'
import { allArticles } from '@/data/docs'
import { securityChecks } from '@/data/securityChecks'
import { tutorials } from '@/data/tutorials'
import { resources, videos } from '@/data/resources'
import { projects } from '@/data/projects'
import { assessments, finalAssessment } from '@/data/assessments'
import { glossary } from '@/data/glossary'

type Result = { type: string; title: string; description: string; to: string; icon: Component; meta?: string }
const app = useAppStore()
const router = useRouter()
const q = ref('')
const inputEl = ref<HTMLInputElement | null>(null)
const activeIndex = ref(0)

const results = computed<Result[]>(() => {
  const term = q.value.trim().toLowerCase()
  if (!term) {
    return [
      { type: 'Page', title: 'Start Learning', description: 'Follow the structured academy path', to: '/start', icon: GraduationCap },
      { type: 'Project', title: 'Applied Projects', description: 'Practise with scenario-based lab work', to: '/projects', icon: Folder },
      { type: 'Assessment', title: 'Knowledge Checks', description: 'Test each module and the final assessment', to: '/assessments', icon: Award },
    ]
  }
  const out: Result[] = []
  for (const a of allArticles) {
    const hay = `${a.title} ${a.description} ${a.category} ${a.content}`.toLowerCase()
    if (hay.includes(term)) out.push({ type: 'Lesson', title: a.title, description: a.description, to: `/learn/${a.categorySlug}/${a.slug}`, icon: BookOpen, meta: a.category })
  }
  for (const c of securityChecks) {
    const hay = `${c.name} ${c.description} ${c.command} ${c.categoryLabel}`.toLowerCase()
    if (hay.includes(term)) out.push({ type: 'Check', title: c.name, description: c.description, to: '/labs', icon: ShieldCheck, meta: c.categoryLabel })
  }
  for (const t of tutorials) {
    const hay = `${t.title} ${t.description} ${t.steps.join(' ')} ${t.category}`.toLowerCase()
    if (hay.includes(term)) out.push({ type: 'Tutorial', title: t.title, description: t.description, to: '/learn', icon: GraduationCap, meta: t.level })
  }
  for (const r of resources) {
    const hay = `${r.title} ${r.description} ${r.publisher} ${r.tags.join(' ')}`.toLowerCase()
    if (hay.includes(term)) out.push({ type: 'Resource', title: r.title, description: r.description, to: '/resources', icon: Library, meta: r.access })
  }
  for (const v of videos) {
    const hay = `${v.title} ${v.description} ${v.channel} ${v.tags.join(' ')}`.toLowerCase()
    if (hay.includes(term)) out.push({ type: 'Video', title: v.title, description: v.description, to: '/videos', icon: Video, meta: v.channel })
  }
  for (const p of projects) {
    const hay = `${p.title} ${p.summary} ${p.scenario} ${p.objectives.join(' ')}`.toLowerCase()
    if (hay.includes(term)) out.push({ type: 'Project', title: p.title, description: p.summary, to: `/projects/${p.id}`, icon: Folder, meta: p.level })
  }
  for (const a of [...assessments, finalAssessment]) {
    const hay = `${a.title} ${a.description} ${a.questions.map((question) => question.question).join(' ')}`.toLowerCase()
    if (hay.includes(term)) out.push({ type: 'Assessment', title: a.title, description: a.description, to: `/assessments/${a.id}`, icon: Award, meta: `${a.questions.length} questions` })
  }
  for (const g of glossary) {
    const hay = `${g.term} ${g.definition} ${g.related.join(' ')}`.toLowerCase()
    if (hay.includes(term)) out.push({ type: 'Glossary', title: g.term, description: g.definition, to: '/glossary', icon: BookOpen, meta: g.category })
  }
  const cmdMatches = securityChecks.filter((c) => c.command.toLowerCase().includes(term)).slice(0, 3)
  for (const c of cmdMatches) {
    if (!out.find((r) => r.title === c.name && r.type === 'Check')) out.push({ type: 'Command', title: c.command, description: c.name, to: '/labs', icon: Terminal, meta: 'Command' })
  }
  return out.slice(0, 12)
})

watch(() => app.searchOpen, async (v) => {
  if (v) {
    q.value = ''
    activeIndex.value = 0
    await nextTick()
    inputEl.value?.focus()
  }
})
watch(q, () => { activeIndex.value = 0 })

function close() { app.closeSearch() }
function go(r: Result) { close(); router.push(r.to) }
function onKey(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    app.searchOpen ? close() : app.openSearch()
  }
  if (!app.searchOpen) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowDown') { e.preventDefault(); activeIndex.value = Math.min(activeIndex.value + 1, results.value.length - 1) }
  if (e.key === 'ArrowUp') { e.preventDefault(); activeIndex.value = Math.max(activeIndex.value - 1, 0) }
  if (e.key === 'Enter' && results.value[activeIndex.value]) { e.preventDefault(); go(results.value[activeIndex.value]) }
}
if (typeof window !== 'undefined') window.addEventListener('keydown', onKey)
</script>

<template>
  <Teleport to="body">
    <transition name="modal">
      <div
        v-if="app.searchOpen"
        class="search-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        @click.self="close()"
      >
        <div class="search-panel">
          <div class="search-input-wrap">
            <Search
              :size="18"
              class="s-icon"
            />
            <input
              ref="inputEl"
              v-model="q"
              class="search-input"
              type="text"
              placeholder="Search lessons, resources, videos, projects, assessments..."
              aria-label="Search"
            >
            <button
              class="close-btn"
              aria-label="Close"
              @click="close()"
            >
              <X :size="16" />
            </button>
          </div>
          <div class="search-results">
            <div class="results-hint">
              {{ q.trim() ? `${results.length} results` : 'Suggestions' }}
            </div>
            <ul
              class="result-list"
              role="listbox"
            >
              <li
                v-for="(r, i) in results"
                :key="r.to + r.title + i"
              >
                <button
                  class="result-item"
                  :class="{ active: i === activeIndex }"
                  @mouseenter="activeIndex = i"
                  @click="go(r)"
                >
                  <div class="r-icon">
                    <component
                      :is="r.icon"
                      :size="16"
                    />
                  </div>
                  <div class="r-body">
                    <div class="r-title">
                      {{ r.title }}
                    </div>
                    <div class="r-desc">
                      {{ r.description }}
                    </div>
                  </div>
                  <span class="r-type">{{ r.meta || r.type }}</span>
                </button>
              </li>
            </ul>
            <div
              v-if="q.trim() && results.length === 0"
              class="no-results"
            >
              No results for "<span>{{ q }}</span>"
            </div>
          </div>
          <div class="search-footer">
            <span><kbd class="kbd">↑</kbd> <kbd class="kbd">↓</kbd> navigate</span>
            <span><kbd class="kbd">Enter</kbd> open</span>
            <span><kbd class="kbd">Esc</kbd> close</span>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.search-overlay{position:fixed;inset:0;background:rgba(2,6,12,.6);z-index:120;display:flex;align-items:flex-start;justify-content:center;padding:min(10vh,5rem) 1rem 1rem}
.search-panel{width:100%;max-width:720px;background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow);overflow:hidden}
.search-input-wrap{display:flex;align-items:center;gap:.75rem;padding:1rem;border-bottom:1px solid var(--border)}
.s-icon{color:var(--text-muted);flex-shrink:0}
.search-input{flex:1;background:transparent;border:none;outline:none;color:var(--text);font-size:1rem;min-width:0}
.search-input::placeholder{color:var(--text-faint)}
.close-btn{color:var(--text-muted);padding:.35rem;border-radius:6px;background:none;border:0;cursor:pointer}
.close-btn:hover{background:var(--surface-2);color:var(--text)}
.search-results{max-height:min(50vh,420px);overflow:auto;padding:.5rem}
.results-hint{padding:.5rem .75rem;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--text-faint)}
.result-list{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:2px}
.result-item{width:100%;display:flex;align-items:center;gap:.75rem;padding:.7rem .75rem;border-radius:8px;border:0;background:transparent;text-align:left;cursor:pointer}
.result-item:hover,.result-item.active{background:var(--surface-2)}
.r-icon{width:30px;height:30px;border-radius:8px;background:var(--surface-3);color:var(--text-muted);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.result-item.active .r-icon{color:var(--primary);background:var(--primary-soft)}
.r-body{flex:1;min-width:0}
.r-title{font-size:.9rem;color:var(--text);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.r-desc{font-size:.78rem;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.r-type{font-size:.68rem;font-weight:600;color:var(--text-faint);background:var(--surface-3);padding:.2rem .45rem;border-radius:5px;flex-shrink:0;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.no-results{padding:1.5rem;text-align:center;color:var(--text-muted);font-size:.9rem}
.no-results span{color:var(--text)}
.search-footer{padding:.75rem 1rem;border-top:1px solid var(--border);display:flex;gap:1rem;flex-wrap:wrap;font-size:.74rem;color:var(--text-muted);background:var(--surface-2)}
.kbd{font:inherit;background:var(--surface);border:1px solid var(--border);border-radius:4px;padding:1px 5px}
.modal-enter-active,.modal-leave-active{transition:opacity .15s ease}
.modal-enter-from,.modal-leave-to{opacity:0}
</style>
