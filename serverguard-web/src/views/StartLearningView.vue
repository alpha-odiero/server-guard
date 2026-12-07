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
.page{max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:32px}
.eyebrow{font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#007EA8;margin:0 0 12px}
h1{font-size:clamp(2rem,4vw,3rem);margin:0;color:#0D274D;letter-spacing:-.02em;line-height:1.1}
.lead{color:#58595B;line-height:1.7;max-width:780px;margin:14px 0 0;font-size:1.12rem}
.progress-card{display:flex;justify-content:space-between;align-items:center;gap:28px;padding:28px;background:linear-gradient(120deg,#F4F7FA,#E7F6FB);border:1px solid #C8E9F4;border-left:5px solid #00BCEB;border-radius:4px;flex-wrap:wrap}
.progress-label{font-size:12px;color:#007EA8;text-transform:uppercase;letter-spacing:.08em;font-weight:800}
.progress-stat{margin-top:8px;color:#58595B;font-size:15px}.progress-stat strong{color:#0D274D;font-size:1.5rem}
.pct{color:#007EA8;font-weight:800;margin-left:8px}
.bar{margin-top:14px;height:9px;background:#D9E6EE;border-radius:999px;overflow:hidden;min-width:280px;max-width:560px}
.bar-fill{height:100%;background:#00BCEB;border-radius:999px}
.btn-primary{display:inline-flex;align-items:center;gap:9px;padding:13px 22px;border-radius:4px;background:#00BCEB;color:#062B35;font-weight:700;text-decoration:none;font-size:15px;border:1px solid #00BCEB;white-space:nowrap}
.btn-primary:hover{background:#009BC2;border-color:#009BC2}
.section h2{font-size:1.7rem;margin:0 0 18px;color:#0D274D}
.pathline{display:flex;flex-wrap:wrap;gap:10px}
.pathstep{display:inline-flex;align-items:center;gap:9px;padding:10px 13px;background:#F7F9FB;border:1px solid #D8DDE3;border-radius:4px;font-size:13px;color:#58595B;font-weight:600}
.pathstep .n{width:22px;height:22px;border-radius:999px;background:#E7F6FB;color:#007EA8;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800}
.modules{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.module{background:#fff;border:1px solid #D8DDE3;border-top:4px solid #00BCEB;border-radius:4px;padding:24px;display:flex;flex-direction:column;transition:box-shadow .18s,transform .18s}
.module:hover{box-shadow:0 10px 24px rgba(13,39,77,.08);transform:translateY(-2px)}
.module-top{display:flex;justify-content:space-between;gap:10px;margin-bottom:10px}
.module-num{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#007EA8}
.module-count{font-size:12px;color:#67696B;font-weight:600}
.module h3{margin:0 0 8px;font-size:1.35rem;color:#0D274D}.muted{color:#58595B;font-size:14.5px;line-height:1.7;margin:0}
.mini-bar{height:5px;background:#E7EBF0;border-radius:999px;margin:18px 0;overflow:hidden}.mini-fill{height:100%;background:#00BCEB}
.lesson-list{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:9px;flex:1}
.lesson-link{display:flex;align-items:flex-start;gap:10px;color:#58595B;text-decoration:none;font-size:14.5px;line-height:1.5}
.lesson-link:hover{color:#007EA8}
.done{color:#58A03D;flex-shrink:0;margin-top:2px}.todo{color:#9FA3A7;flex-shrink:0;margin-top:2px}
.more{font-size:12.5px;color:#67696B;padding-left:24px}
.module-open{margin-top:20px;display:inline-flex;align-items:center;gap:7px;color:#007EA8;text-decoration:none;font-size:14px;font-weight:700;padding-top:14px;border-top:1px solid #E7EBF0}
.module-open:hover{text-decoration:underline;text-underline-offset:3px}
@media (max-width:900px){.modules{grid-template-columns:1fr}.bar{min-width:0;width:100%}.progress-card{align-items:flex-start}}
</style>
