<script setup lang="ts">
import { computed, ref } from 'vue'
import { docCategories } from '@/data/docs'
import { resourceCategoryMeta, resources, videos } from '@/data/resources'
import { ArrowRight, ExternalLink, GraduationCap, Library, Search, Video } from '@/utils/icons'

const query = ref('')
const activeCategory = ref('all')
const activeModule = ref('all')
const showVideos = ref(false)

const categories = computed(() => [
  { id: 'all', label: 'All resources', description: 'Every verified reference in the academy library.' },
  ...resourceCategoryMeta,
])

const moduleOptions = computed(() => docCategories.map((category) => ({ slug: category.slug, title: category.title })))

function matchesQuery(value: string) {
  const term = query.value.trim().toLowerCase()
  return !term || value.toLowerCase().includes(term)
}

function matchesResource(item: { title: string; description: string; publisher: string; category: string; tags: string[]; modules: string[] }) {
  const haystack = [item.title, item.description, item.publisher, item.tags.join(' '), moduleLabel(item.modules[0] || '')].join(' ')
  const categoryMatch = activeCategory.value === 'all' || item.category === activeCategory.value
  return matchesQuery(haystack) && (activeModule.value === 'all' || item.modules.includes(activeModule.value)) && categoryMatch
}

function matchesVideo(item: { title: string; description: string; channel: string; tags: string[]; modules: string[] }) {
  const haystack = [item.title, item.description, item.channel, item.tags.join(' ')].join(' ')
  return matchesQuery(haystack) && (activeModule.value === 'all' || item.modules.includes(activeModule.value))
}

const filteredResources = computed(() => resources.filter(matchesResource))
const featuredResources = computed(() => resources.filter((item) => item.featured).slice(0, 4))
const filteredVideos = computed(() => videos.filter(matchesVideo))
const featuredVideos = computed(() => videos.filter((item) => item.featured).slice(0, 3))

function moduleLabel(slug: string) {
  return docCategories.find((category) => category.slug === slug)?.title || slug
}

function categoryLabel(id: string) {
  return resourceCategoryMeta.find((category) => category.id === id)?.label || id
}

function resetFilters() {
  query.value = ''
  activeCategory.value = 'all'
  activeModule.value = 'all'
  showVideos.value = false
}
</script>

<template>
  <div class="resources-page">
    <header class="page-head">
      <div>
        <p class="eyebrow">
          Learning library
        </p>
        <h1>Verified Linux security resources</h1>
        <p>Authoritative manuals, free courses, safe labs, tools, reading, and video learning—mapped to the academy modules.</p>
        <p class="notice">
          Access labels reflect what the provider advertised when checked. Confirm current terms on the provider site. Practice only in authorized environments.
        </p>
      </div>
      <Library :size="54" />
    </header>

    <section class="featured">
      <div
        v-for="item in featuredResources"
        :key="item.id"
        class="featured-card"
      >
        <span class="featured-label">
          {{ categoryLabel(item.category) }}
        </span>
        <h2>{{ item.title }}</h2>
        <p>{{ item.description }}</p>
        <a
          :href="item.url"
          target="_blank"
          rel="noopener noreferrer"
        >Open resource <ExternalLink :size="15" /></a>
      </div>
    </section>

    <section class="filters">
      <label class="search">
        <Search :size="18" />
        <input
          v-model="query"
          type="search"
          placeholder="Search resources, publishers, tags..."
          aria-label="Search resources"
        >
      </label>
      <label>
        <span>Category</span>
        <select v-model="activeCategory">
          <option
            v-for="category in categories"
            :key="category.id"
            :value="category.id"
          >
            {{ category.label }}
          </option>
        </select>
      </label>
      <label>
        <span>Module</span>
        <select v-model="activeModule">
          <option value="all">
            All modules
          </option>
          <option
            v-for="module in moduleOptions"
            :key="module.slug"
            :value="module.slug"
          >
            {{ module.title }}
          </option>
        </select>
      </label>
      <button
        class="reset"
        @click="resetFilters"
      >
        Reset
      </button>
    </section>

    <div class="section-head">
      <h2>Documentation, courses, labs, and tools</h2>
      <span>{{ filteredResources.length }} resources</span>
    </div>

    <section class="grid">
      <article
        v-for="item in filteredResources"
        :key="item.id"
        class="card"
      >
        <div class="card-top">
          <span class="badge">{{ categoryLabel(item.category) }}</span>
          <span class="access">{{ item.access }}</span>
        </div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
        <div class="tags">
          <span
            v-for="tag in item.tags.slice(0, 4)"
            :key="tag"
          >
            {{ tag }}
          </span>
        </div>
        <div class="modules">
          <span
            v-for="slug in item.modules.slice(0, 2)"
            :key="slug"
          >
            {{ moduleLabel(slug) }}
          </span>
        </div>
        <a
          :href="item.url"
          target="_blank"
          rel="noopener noreferrer"
        >{{ item.publisher }} <ExternalLink :size="14" /></a>
      </article>
      <div
        v-if="!filteredResources.length"
        class="empty"
      >
        No resources match those filters. Try a broader search.
      </div>
    </section>

    <div class="section-head video-head">
      <div>
        <p class="eyebrow">
          Video learning
        </p>
        <h2>Instructional videos and playlists</h2>
        <p>Use videos to reinforce a lesson, not as a substitute for hands-on practice in a lab you control.</p>
      </div>
      <button
        class="toggle"
        @click="showVideos = !showVideos"
      >
        {{ showVideos ? 'Hide videos' : `Show ${videos.length} videos` }} <ArrowRight :size="15" />
      </button>
    </div>

    <section
      v-if="showVideos"
      class="video-grid"
    >
      <article
        v-for="item in [...featuredVideos, ...filteredVideos.filter((video) => !featuredVideos.some((featured) => featured.id === video.id))]"
        :key="item.id"
        class="video-card"
      >
        <div class="video-icon">
          <Video :size="24" />
        </div>
        <div>
          <span class="badge">{{ item.level }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <p class="channel">
            {{ item.channel }}<span v-if="item.duration"> · {{ item.duration }}</span>
          </p>
          <a
            :href="item.url"
            target="_blank"
            rel="noopener noreferrer"
          >Watch <ExternalLink :size="14" /></a>
        </div>
      </article>
      <div
        v-if="!filteredVideos.length"
        class="empty"
      >
        No videos match those filters.
      </div>
    </section>

    <section class="cta">
      <div>
        <GraduationCap :size="28" />
        <div>
          <h2>Turn references into practice</h2>
          <p>Use the projects and assessments to check what you can actually do.</p>
        </div>
      </div>
      <RouterLink to="/projects">
        Browse projects <ArrowRight :size="16" />
      </RouterLink>
    </section>
  </div>
</template>

<style scoped>
.resources-page{max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:26px}
.page-head{display:flex;justify-content:space-between;gap:28px;align-items:flex-start;padding:10px 0 24px;border-bottom:1px solid var(--border-light)}
.page-head>svg{color:var(--color-primary);flex-shrink:0}
.eyebrow{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#007EA8;margin:0 0 10px}
h1{font-size:clamp(2rem,4vw,3rem);line-height:1.1;color:#0D274D;margin:0 0 12px}
.page-head p{color:#58595B;line-height:1.7;max-width:800px;margin:0}
.notice{margin-top:12px!important;font-size:14px;padding:10px 14px;border-left:4px solid var(--color-warning);background:#FFFBEB}
.featured{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.featured-card{background:#F4F7FA;border:1px solid #D8DDE3;border-top:4px solid var(--color-primary);padding:18px;display:flex;flex-direction:column;gap:8px}
.featured-label{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:#007EA8}
.featured-card h2{font-size:1.05rem;margin:0;color:#0D274D;line-height:1.35}
.featured-card p{font-size:13.5px;line-height:1.6;color:#58595B;margin:0 0 auto}
.featured-card a,.card>a,.video-card a{color:#007EA8;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;gap:6px;font-size:14px}
.featured-card a:hover,.card>a:hover,.video-card a:hover{text-decoration:underline;text-underline-offset:3px}
.filters{display:grid;grid-template-columns:minmax(220px,1fr) 220px 260px auto;gap:14px;align-items:end;background:#F7F9FB;border:1px solid #D8DDE3;padding:18px}
.filters label{display:flex;flex-direction:column;gap:7px;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#58595B}
.search{flex-direction:row!important;align-items:center;gap:10px!important;background:#fff;border:1px solid #D8DDE3;padding:0 12px}
.search input{flex:1;min-width:0;border:0;outline:0;padding:12px 0;font-size:15px;color:var(--color-text);background:transparent}
.filters select{padding:11px 12px;border:1px solid #D8DDE3;border-radius:4px;background:#fff;color:var(--color-text);font-size:15px}
.reset,.toggle{border:1px solid #00BCEB;background:#fff;color:#007EA8;padding:11px 16px;border-radius:4px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:8px}
.reset:hover,.toggle:hover{background:#E7F6FB}
.section-head{display:flex;align-items:flex-end;justify-content:space-between;gap:18px;margin-bottom:6px}
.section-head h2{font-size:1.7rem;color:#0D274D;margin:0}
.section-head>span{font-size:14px;color:#67696B;font-weight:700}
.section-head p{color:#58595B;margin:8px 0 0;line-height:1.6}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.card{display:flex;flex-direction:column;gap:10px;background:#fff;border:1px solid #D8DDE3;border-top:3px solid #00BCEB;padding:20px}
.card:hover{border-color:#00BCEB;box-shadow:0 8px 20px rgba(13,39,77,.08)}
.card-top{display:flex;justify-content:space-between;gap:8px;align-items:center}
.badge{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#005073;background:#E7F6FB;padding:4px 8px;border-radius:999px}
.access{font-size:12px;font-weight:700;color:#58A03D}
.card h3,.video-card h3{margin:0;color:#0D274D;font-size:1.15rem;line-height:1.35}
.card p,.video-card p{font-size:14px;line-height:1.65;color:#58595B;margin:0}
.tags,.modules{display:flex;gap:6px;flex-wrap:wrap}
.tags span{font-size:11px;background:#F4F7FA;border:1px solid #E7EBF0;padding:3px 7px;border-radius:3px;color:#58595B}
.modules span{font-size:11px;color:#007EA8;font-weight:700}
.card>a{margin-top:auto}
.video-head{margin-top:10px}
.video-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.video-card{display:flex;gap:16px;background:#fff;border:1px solid #D8DDE3;padding:20px}
.video-icon{width:46px;height:46px;border-radius:4px;background:#E7F6FB;color:#007EA8;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.video-card>div:last-child{display:flex;flex-direction:column;gap:8px;min-width:0}
.channel{font-size:12.5px!important;color:#67696B!important}
.empty{grid-column:1/-1;padding:24px;border:1px dashed #D8DDE3;background:#F7F9FB;text-align:center;color:#67696B}
.cta{display:flex;align-items:center;justify-content:space-between;gap:20px;background:#0D274D;color:#fff;padding:24px 28px}
.cta>div{display:flex;justify-content:space-between;gap:18px;align-items:center}
.cta h2{margin:0 0 6px;font-size:1.3rem}
.cta p{margin:0;color:#C6D6E2}
.cta>a{display:inline-flex;align-items:center;gap:8px;background:#00BCEB;color:#062B35;padding:11px 18px;border-radius:4px;font-weight:700;text-decoration:none;white-space:nowrap}
@media(max-width:1100px){.featured{grid-template-columns:repeat(2,minmax(0,1fr))}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.filters{grid-template-columns:1fr 1fr}}
@media(max-width:760px){.page-head>svg{display:none}.featured,.grid,.video-grid,.filters{grid-template-columns:1fr}.section-head{align-items:flex-start;flex-direction:column}.cta{align-items:flex-start;flex-direction:column}}
</style>
