<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { docCategories, allArticles } from '@/data/docs'
import { useLearningStore } from '@/stores/learning.store'
import { ArrowRight, BookOpen, CheckCircle } from '@/utils/icons'
const learn = useLearningStore()
const total = allArticles.length
const done = computed(() => learn.lessonCount)
const pct = computed(() => total ? Math.round((done.value/total)*100) : 0)
const resume = computed(() => {
  if (learn.lastLesson) {
    const a = allArticles.find(x => `/learn/${x.categorySlug}/${x.slug}` === learn.lastLesson)
    if (a) return a
  }
  return allArticles[0]
})
function catProgress(slug:string){ const arr = allArticles.filter(a=>a.categorySlug===slug); const d = arr.filter(a=>learn.isLessonDone(a.categorySlug+'/'+a.slug)).length; return {d, t:arr.length, pct: arr.length?Math.round(d/arr.length*100):0} }
function lessonLink(categorySlug: string, slug: string) { return `/learn/${categorySlug}/${slug}` }
</script>
<template>
  <div class="page">
    <div class="hero">
      <p class="eyebrow">
        Start learning
      </p>
      <h1>Linux Security Learning Path</h1>
      <p class="lead">
        Follow a structured path from Linux fundamentals to server hardening, auditing, and the ServerGuard toolkit. Progress is saved locally in your browser.
      </p>
    </div>

    <div class="progress-card">
      <div>
        <div class="progress-label">
          Your progress
        </div>
        <div class="progress-stat">
          <strong>{{ done }}</strong> / {{ total }} lessons completed <span class="pct">{{ pct }}%</span>
        </div>
        <div class="bar">
          <div
            class="bar-fill"
            :style="{width:pct+'%'}"
          />
        </div>
      </div>
      <RouterLink
        v-if="resume"
        class="btn-primary"
        :to="lessonLink(resume.categorySlug, resume.slug)"
      >Continue learning <ArrowRight :size="16" /></RouterLink>
    </div>

    <section class="section">
      <h2>Learning pathway</h2>
      <div class="pathline">
        <span
          v-for="(c,i) in docCategories"
          :key="c.slug"
          class="pathstep"
        ><span class="n">{{ i+1 }}</span>{{ c.title }}</span>
      </div>
    </section>

    <section class="section">
      <h2>Modules</h2>
      <div class="modules">
        <article
          v-for="(c,i) in docCategories"
          :key="c.slug"
          class="module"
        >
          <div class="module-top">
            <div class="module-num">
              Module {{ String(i+1).padStart(2,'0') }}
            </div>
            <div class="module-count">
              {{ catProgress(c.slug).d }}/{{ catProgress(c.slug).t }} done
            </div>
          </div>
          <h3>{{ c.title }}</h3>
          <p class="muted">
            {{ c.description }}
          </p>
          <div class="mini-bar">
            <div
              class="mini-fill"
              :style="{width:catProgress(c.slug).pct+'%'}"
            />
          </div>
          <ul class="lesson-list">
            <li
              v-for="a in c.articles.slice(0,5)"
              :key="a.slug"
            >
              <RouterLink
                :to="lessonLink(c.slug, a.slug)"
                class="lesson-link"
              >
                <CheckCircle
                  v-if="learn.isLessonDone(c.slug+'/'+a.slug)"
                  :size="14"
                  class="done"
                />
                <BookOpen
                  v-else
                  :size="14"
                  class="todo"
                />
                <span>{{ a.title }}</span>
              </RouterLink>
            </li>
            <li
              v-if="c.articles.length>5"
              class="more"
            >
              + {{ c.articles.length-5 }} more lessons
            </li>
          </ul>
          <RouterLink
            class="module-open"
            :to="lessonLink(c.slug, c.articles[0].slug)"
          >Open module <ArrowRight :size="14" /></RouterLink>
        </article>
      </div>
    </section>
  </div>
</template>
<style scoped>
.page{max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:28px}
.eyebrow{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--primary);margin:0 0 10px}
h1{font-family:var(--font-heading);font-size:clamp(1.8rem,3.5vw,2.8rem);margin:0;color:var(--text);letter-spacing:-.02em}
.lead{color:var(--text-muted);line-height:1.8;max-width:760px;margin:12px 0 0}
.progress-card{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:20px;background:var(--surface);border:1px solid var(--border);border-radius:12px;flex-wrap:wrap}
.progress-label{font-size:12px;color:var(--text-faint);text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.progress-stat{margin-top:6px;color:var(--text-muted)} .progress-stat strong{color:var(--text);font-size:1.2rem}
.pct{color:var(--primary);font-weight:700;margin-left:8px}
.bar{margin-top:12px;height:8px;background:var(--surface-3);border-radius:999px;overflow:hidden;min-width:280px;max-width:520px}
.bar-fill{height:100%;background:var(--primary);border-radius:999px}
.btn-primary{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:8px;background:var(--primary);color:#052e16;font-weight:700;text-decoration:none;font-size:14px}
.section h2{font-family:var(--font-heading);font-size:1.4rem;margin:0 0 14px;color:var(--text)}
.pathline{display:flex;flex-wrap:wrap;gap:8px}
.pathstep{display:inline-flex;align-items:center;gap:8px;padding:8px 10px;background:var(--surface);border:1px solid var(--border);border-radius:8px;font-size:12px;color:var(--text-muted)}
.pathstep .n{width:18px;height:18px;border-radius:999px;background:rgba(34,197,94,.12);color:var(--primary);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700}
.modules{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.module{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:20px;display:flex;flex-direction:column}
.module-top{display:flex;justify-content:space-between;gap:10px;margin-bottom:8px}
.module-num{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--primary)}
.module-count{font-size:12px;color:var(--text-faint)}
.module h3{margin:0 0 6px;font-size:18px;color:var(--text)} .muted{color:var(--text-muted);font-size:14px;line-height:1.7;margin:0}
.mini-bar{height:4px;background:var(--surface-3);border-radius:999px;margin:14px 0;overflow:hidden}.mini-fill{height:100%;background:var(--primary)}
.lesson-list{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;flex:1}
.lesson-link{display:flex;align-items:flex-start;gap:10px;color:var(--text-muted);text-decoration:none;font-size:14px;line-height:1.5}
.lesson-link:hover{color:var(--text)}
.done{color:var(--primary);flex-shrink:0;margin-top:2px}.todo{color:var(--text-faint);flex-shrink:0;margin-top:2px}
.more{font-size:12px;color:var(--text-faint);padding-left:24px}
.module-open{margin-top:16px;display:inline-flex;align-items:center;gap:6px;color:var(--primary);text-decoration:none;font-size:13px;font-weight:600}
@media (max-width:900px){.modules{grid-template-columns:1fr}.bar{min-width:0;width:100%}}
</style>
