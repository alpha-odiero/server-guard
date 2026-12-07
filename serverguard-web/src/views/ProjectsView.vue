<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { docCategories } from '@/data/docs'
import { projects } from '@/data/projects'
import { resources, videos } from '@/data/resources'
import { useLearningStore } from '@/stores/learning.store'
import { ArrowRight, CheckCircle, ExternalLink, Folder, ListChecks, Shield, Wrench } from '@/utils/icons'

const route = useRoute()
const learn = useLearningStore()
const query = ref('')
const level = ref('all')

const projectId = computed(() => String(route.params.id || ''))
const current = computed(() => projects.find((item) => item.id === projectId.value) || null)

const levels = ['all', 'Beginner', 'Intermediate', 'Advanced']

const filtered = computed(() => projects.filter((item) => {
  const term = query.value.trim().toLowerCase()
  const haystack = [item.title, item.summary, item.scenario, item.objectives.join(' '), item.level].join(' ').toLowerCase()
  return (!term || haystack.includes(term)) && (level.value === 'all' || item.level === level.value)
}))

function moduleTitle(slug: string) {
  return docCategories.find((category) => category.slug === slug)?.title || slug
}

function moduleLink(slug: string) {
  const category = docCategories.find((item) => item.slug === slug)
  return category?.articles[0] ? `/learn/${slug}/${category.articles[0].slug}` : '/start'
}

function linkedResource(id: string) {
  const resource = resources.find((item) => item.id === id)
  if (resource) return { title: resource.title, url: resource.url, type: 'Resource' }
  const video = videos.find((item) => item.id === id)
  if (video) return { title: video.title, url: video.url, type: 'Video' }
  return null
}

function reset() {
  query.value = ''
  level.value = 'all'
}
</script>

<template>
  <div class="page">
    <template v-if="current">
      <header class="detail-head">
        <div class="breadcrumbs">
          <RouterLink to="/">Home</RouterLink><span>/</span>
          <RouterLink to="/projects">Projects</RouterLink><span>/</span>
          <span>{{ current.title }}</span>
        </div>
        <p class="eyebrow">
          {{ current.level }} project · {{ current.time }}
        </p>
        <h1>{{ current.title }}</h1>
        <p class="lead">
          {{ current.summary }}
        </p>
        <div class="detail-actions">
          <RouterLink to="/projects">
            All projects
          </RouterLink>
          <a
            :href="moduleLink(current.moduleSlug)"
            class="secondary"
          >Related module <ArrowRight :size="15" /></a>
          <button
            class="secondary"
            @click="learn.markLab(current.id)"
          >
            <CheckCircle
              :size="15"
              :class="learn.isLabDone(current.id) ? 'done' : ''"
            />
            {{ learn.isLabDone(current.id) ? 'Project complete' : 'Mark complete' }}
          </button>
        </div>
      </header>

      <section class="detail-grid">
        <div class="main-col">
          <article class="panel">
            <h2><Folder :size="20" /> Scenario</h2>
            <p>{{ current.scenario }}</p>
          </article>

          <article class="panel">
            <h2><ListChecks :size="20" /> Objectives</h2>
            <ul>
              <li
                v-for="objective in current.objectives"
                :key="objective"
              >
                {{ objective }}
              </li>
            </ul>
          </article>

          <article class="panel">
            <h2><Wrench :size="20" /> Requirements</h2>
            <ul>
              <li
                v-for="requirement in current.requirements"
                :key="requirement"
              >
                {{ requirement }}
              </li>
            </ul>
          </article>

          <article class="panel steps">
            <h2><ListChecks :size="20" /> Step-by-step plan</h2>
            <div
              v-for="(step, index) in current.steps"
              :key="step.title"
              class="step"
            >
              <div class="step-num">
                {{ index + 1 }}
              </div>
              <div>
                <h3>{{ step.title }}</h3>
                <p>{{ step.detail }}</p>
                <pre v-if="step.command"><code>{{ step.command }}</code></pre>
              </div>
            </div>
          </article>
        </div>

        <aside class="side-col">
          <article class="panel">
            <h2><Shield :size="20" /> Safety notes</h2>
            <ul>
              <li
                v-for="item in current.security"
                :key="item"
              >
                {{ item }}
              </li>
            </ul>
          </article>
          <article class="panel">
            <h2>Pitfalls</h2>
            <ul>
              <li
                v-for="item in current.pitfalls"
                :key="item"
              >
                {{ item }}
              </li>
            </ul>
          </article>
          <article class="panel">
            <h2>Deliverables</h2>
            <ul>
              <li
                v-for="item in current.deliverables"
                :key="item"
              >
                {{ item }}
              </li>
            </ul>
          </article>
          <article class="panel">
            <h2>Verification</h2>
            <ul>
              <li
                v-for="item in current.verification"
                :key="item"
              >
                {{ item }}
              </li>
            </ul>
          </article>
          <article class="panel">
            <h2>Linked resources</h2>
            <div class="links">
              <a
                v-for="id in current.resources"
                :key="id"
                :href="linkedResource(id)?.url"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ linkedResource(id)?.title || id }}
                <span>{{ linkedResource(id)?.type || 'Missing' }}</span>
                <ExternalLink :size="13" />
              </a>
            </div>
          </article>
        </aside>
      </section>
    </template>

    <template v-else>
      <header class="page-head">
        <div>
          <p class="eyebrow">
            Applied practice
          </p>
          <h1>Linux security projects</h1>
          <p>Complete real-world scenarios in a lab. Every project includes scope, safety notes, verification criteria, and deliverables.</p>
        </div>
        <Folder :size="54" />
      </header>

      <section class="filters">
        <label class="search">
          <Folder :size="18" />
          <input
            v-model="query"
            type="search"
            placeholder="Search projects..."
            aria-label="Search projects"
          >
        </label>
        <label>
          <span>Level</span>
          <select v-model="level">
            <option
              v-for="item in levels"
              :key="item"
              :value="item"
            >
              {{ item === 'all' ? 'All levels' : item }}
            </option>
          </select>
        </label>
        <button @click="reset">
          Reset
        </button>
      </section>

      <div class="section-head">
        <h2>{{ filtered.length }} projects</h2>
        <RouterLink to="/assessments">
          Test your knowledge <ArrowRight :size="15" />
        </RouterLink>
      </div>

      <section class="grid">
        <RouterLink
          v-for="item in filtered"
          :key="item.id"
          :to="`/projects/${item.id}`"
          class="card"
        >
          <div class="card-top">
            <span class="level">{{ item.level }}</span>
            <span>{{ item.time }}</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.summary }}</p>
          <div class="card-foot">
            <span>{{ moduleTitle(item.moduleSlug) }}</span>
            <CheckCircle
              v-if="learn.isLabDone(item.id)"
              :size="16"
              class="done"
            />
            <ArrowRight :size="16" />
          </div>
        </RouterLink>
      </section>
    </template>
  </div>
</template>

<style scoped>
.page{max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:24px}
.page-head,.detail-head{padding:10px 0 24px;border-bottom:1px solid var(--border-light)}
.page-head{display:flex;justify-content:space-between;align-items:flex-start;gap:24px}
.page-head>svg{color:#007EA8;flex-shrink:0}
.eyebrow{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#007EA8;margin:0 0 10px}
h1{font-size:clamp(2rem,4vw,3rem);line-height:1.1;color:#0D274D;margin:0 0 12px}
.lead{font-size:1.12rem;line-height:1.7;color:#58595B;max-width:820px;margin:0}
.breadcrumbs{display:flex;gap:8px;flex-wrap:wrap;font-size:13px;color:#67696B;margin-bottom:16px}
.breadcrumbs a{color:#007EA8;text-decoration:none}.breadcrumbs span{color:#9FA3A7}
.detail-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.detail-actions a,.detail-actions button{display:inline-flex;align-items:center;gap:8px;padding:11px 16px;border-radius:4px;border:1px solid #00BCEB;background:#00BCEB;color:#062B35;font-weight:700;text-decoration:none;cursor:pointer;font-size:14px}
.detail-actions .secondary{background:#fff;color:#007EA8}
.detail-actions a:hover,.detail-actions button:hover{filter:brightness(.97)}
.done{color:#58A03D}
.filters{display:grid;grid-template-columns:minmax(240px,1fr) 220px auto;gap:14px;align-items:end;background:#F7F9FB;border:1px solid #D8DDE3;padding:18px}
.filters label{display:flex;flex-direction:column;gap:7px;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#58595B}
.search{flex-direction:row!important;align-items:center;gap:10px!important;background:#fff;border:1px solid #D8DDE3;padding:0 12px}
.search input{flex:1;min-width:0;border:0;outline:0;padding:12px 0;font-size:15px;background:transparent;color:var(--color-text)}
.filters select,.filters button{padding:11px 12px;border:1px solid #D8DDE3;border-radius:4px;background:#fff;color:var(--color-text);font-size:15px}
.filters button{cursor:pointer;font-weight:700;color:#007EA8;border-color:#00BCEB}
.section-head{display:flex;justify-content:space-between;align-items:center;gap:16px}
.section-head h2{font-size:1.6rem;margin:0;color:#0D274D}
.section-head a{display:inline-flex;align-items:center;gap:7px;color:#007EA8;font-weight:700;text-decoration:none}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.card{display:flex;flex-direction:column;gap:10px;background:#fff;border:1px solid #D8DDE3;border-top:4px solid #00BCEB;padding:20px;text-decoration:none;color:inherit}
.card:hover{border-color:#00BCEB;box-shadow:0 8px 20px rgba(13,39,77,.08)}
.card-top{display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#67696B}
.level{color:#005073;background:#E7F6FB;padding:4px 8px;border-radius:999px}
.card h3{font-size:1.15rem;line-height:1.35;color:#0D274D;margin:0}
.card p{font-size:14px;line-height:1.65;color:#58595B;margin:0}
.card-foot{margin-top:auto;padding-top:14px;border-top:1px solid #E7EBF0;display:flex;align-items:center;gap:8px;color:#007EA8;font-size:12.5px;font-weight:700}
.card-foot>span{margin-right:auto;color:#67696B}
.detail-grid{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:22px;align-items:start}
.main-col,.side-col{display:flex;flex-direction:column;gap:16px}
.panel{background:#fff;border:1px solid #D8DDE3;padding:22px}
.panel h2{display:flex;align-items:center;gap:10px;font-size:1.25rem;color:#0D274D;margin:0 0 14px}
.panel p,.panel li{color:#58595B;line-height:1.75;font-size:15px}
.panel ul{margin:0;padding-left:22px}
.panel li{margin-bottom:8px}
.step{display:flex;gap:16px;padding:16px 0;border-top:1px solid #E7EBF0}
.step:first-of-type{border-top:0;padding-top:0}
.step-num{width:32px;height:32px;flex-shrink:0;border-radius:999px;background:#E7F6FB;color:#007EA8;display:flex;align-items:center;justify-content:center;font-weight:800}
.step h3{font-size:1.05rem;color:#0D274D;margin:0 0 6px}
.step p{margin:0 0 10px}
.step pre{margin:0;padding:13px;background:#0F2A3D;color:#D7E9F4;border-radius:4px;overflow:auto;font:13px/1.7 var(--font-mono);white-space:pre-wrap}
.links{display:flex;flex-direction:column;gap:8px}
.links a{display:grid;grid-template-columns:1fr auto auto;gap:8px;align-items:center;color:#007EA8;font-size:14px;font-weight:700;text-decoration:none}
.links a span{font-size:10px;text-transform:uppercase;color:#67696B;background:#F4F7FA;padding:3px 6px;border-radius:3px}
@media(max-width:1050px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.detail-grid{grid-template-columns:1fr}}
@media(max-width:720px){.page-head>svg{display:none}.grid,.filters{grid-template-columns:1fr}.section-head{align-items:flex-start;flex-direction:column}}
</style>
