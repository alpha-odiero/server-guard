<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { docCategories } from '@/data/docs'
import { videos } from '@/data/resources'
import { ArrowRight, ExternalLink, Play, Video } from '@/utils/icons'

const query = ref('')
const level = ref('all')
const moduleSlug = ref('all')

const levels = ['all', 'Beginner', 'Intermediate', 'Advanced']

const filtered = computed(() => videos.filter((item) => {
  const term = query.value.trim().toLowerCase()
  const haystack = [item.title, item.description, item.channel, item.tags.join(' ')].join(' ').toLowerCase()
  return (!term || haystack.includes(term))
    && (level.value === 'all' || item.level === level.value)
    && (moduleSlug.value === 'all' || item.modules.includes(moduleSlug.value))
}))

function moduleTitle(slug: string) {
  return docCategories.find((category) => category.slug === slug)?.title || slug
}

function moduleLink(slug: string) {
  const category = docCategories.find((item) => item.slug === slug)
  return category?.articles[0] ? `/learn/${slug}/${category.articles[0].slug}` : '/start'
}

function thumbnail(id?: string) {
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : ''
}

function reset() {
  query.value = ''
  level.value = 'all'
  moduleSlug.value = 'all'
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <div>
        <p class="eyebrow">
          Video library
        </p>
        <h1>Learn by watching, then practise</h1>
        <p>These videos are external resources from verified publishers. They complement the hands-on lessons and labs in this academy.</p>
        <p class="notice">
          Commands shown in videos may target different distributions. Verify every command against your own authorized system before running it.
        </p>
      </div>
      <Play :size="54" />
    </header>

    <section class="filters">
      <label class="search">
        <Video :size="18" />
        <input
          v-model="query"
          type="search"
          placeholder="Search videos and playlists..."
          aria-label="Search videos"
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
      <label>
        <span>Module</span>
        <select v-model="moduleSlug">
          <option value="all">
            All modules
          </option>
          <option
            v-for="category in docCategories"
            :key="category.slug"
            :value="category.slug"
          >
            {{ category.title }}
          </option>
        </select>
      </label>
      <button @click="reset">
        Reset
      </button>
    </section>

    <div class="section-head">
      <h2>{{ filtered.length }} videos and playlists</h2>
      <RouterLink to="/resources">
        Browse all resources <ArrowRight :size="15" />
      </RouterLink>
    </div>

    <section class="grid">
      <article
        v-for="item in filtered"
        :key="item.id"
        class="card"
      >
        <a
          class="thumb"
          :href="item.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Watch ${item.title}`"
        >
          <img
            v-if="thumbnail(item.youtubeId)"
            :src="thumbnail(item.youtubeId)"
            :alt="item.title"
            loading="lazy"
          >
          <span
            v-else
            class="thumb-fallback"
          ><Video :size="34" /></span>
          <span class="play"><Play :size="18" /></span>
        </a>
        <div class="body">
          <div class="meta">
            <span class="level">{{ item.level }}</span>
            <span v-if="item.duration">{{ item.duration }}</span>
            <span v-if="item.featured">Featured</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <p class="channel">
            {{ item.channel }}
          </p>
          <div class="modules">
            <RouterLink
              v-for="slug in item.modules.slice(0, 3)"
              :key="slug"
              :to="moduleLink(slug)"
            >
              {{ moduleTitle(slug) }}
            </RouterLink>
          </div>
          <a
            :href="item.url"
            target="_blank"
            rel="noopener noreferrer"
          >Open on YouTube <ExternalLink :size="14" /></a>
        </div>
      </article>
      <div
        v-if="!filtered.length"
        class="empty"
      >
        No videos match these filters.
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{max-width:1200px;margin:0 auto;display:flex;flex-direction:column;gap:24px}
.page-head{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;padding:10px 0 24px;border-bottom:1px solid var(--border-light)}
.page-head>svg{color:#007EA8;flex-shrink:0}
.eyebrow{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#007EA8;margin:0 0 10px}
h1{font-size:clamp(2rem,4vw,3rem);line-height:1.1;color:#0D274D;margin:0 0 12px}
.page-head p{color:#58595B;line-height:1.7;max-width:800px;margin:0}
.notice{margin-top:12px!important;font-size:14px;padding:10px 14px;border-left:4px solid var(--color-warning);background:#FFFBEB}
.filters{display:grid;grid-template-columns:minmax(240px,1fr) 180px 280px auto;gap:14px;align-items:end;background:#F7F9FB;border:1px solid #D8DDE3;padding:18px}
.filters label{display:flex;flex-direction:column;gap:7px;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#58595B}
.search{flex-direction:row!important;align-items:center;gap:10px!important;background:#fff;border:1px solid #D8DDE3;padding:0 12px}
.search input{flex:1;min-width:0;border:0;outline:0;padding:12px 0;font-size:15px;background:transparent;color:var(--color-text)}
.filters select,.filters button{padding:11px 12px;border:1px solid #D8DDE3;border-radius:4px;background:#fff;color:var(--color-text);font-size:15px}
.filters button{cursor:pointer;font-weight:700;color:#007EA8;border-color:#00BCEB}
.filters button:hover{background:#E7F6FB}
.section-head{display:flex;justify-content:space-between;align-items:center;gap:16px}
.section-head h2{font-size:1.6rem;margin:0;color:#0D274D}
.section-head a{display:inline-flex;align-items:center;gap:7px;color:#007EA8;font-weight:700;text-decoration:none}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.card{background:#fff;border:1px solid #D8DDE3;border-top:4px solid #00BCEB;display:flex;flex-direction:column;overflow:hidden}
.thumb{position:relative;aspect-ratio:16/9;background:#0F2A3D;display:block}
.thumb img{width:100%;height:100%;object-fit:cover}
.thumb-fallback{width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#8FA8BB}
.play{position:absolute;left:12px;bottom:12px;background:#00BCEB;color:#062B35;border-radius:999px;padding:8px;display:flex}
.body{padding:18px;display:flex;flex-direction:column;gap:9px;flex:1}
.meta{display:flex;gap:8px;flex-wrap:wrap;font-size:11px;font-weight:800;text-transform:uppercase;color:#67696B}
.level{color:#005073;background:#E7F6FB;padding:4px 8px;border-radius:999px}
.card h3{font-size:1.1rem;line-height:1.4;margin:0;color:#0D274D}
.card p{font-size:14px;line-height:1.65;color:#58595B;margin:0}
.channel{font-size:12.5px!important;color:#67696B!important}
.modules{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}
.modules a{font-size:11px;font-weight:700;color:#007EA8;background:#F4F7FA;border:1px solid #E7EBF0;padding:3px 7px;border-radius:3px;text-decoration:none}
.card>a:last-child{color:#007EA8;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;gap:6px;font-size:14px}
.empty{grid-column:1/-1;padding:26px;text-align:center;background:#F7F9FB;border:1px dashed #D8DDE3;color:#67696B}
@media(max-width:1100px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.filters{grid-template-columns:1fr 1fr}}
@media(max-width:720px){.page-head>svg{display:none}.grid,.filters{grid-template-columns:1fr}.section-head{align-items:flex-start;flex-direction:column}}
</style>
