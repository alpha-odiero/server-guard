<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MarkdownIt from 'markdown-it'
import DOMPurify from 'dompurify'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'
import { useDocumentationStore } from '@/stores/documentation.store'

const route = useRoute()
const router = useRouter()
const store = useDocumentationStore()
const q = ref('')
const md = new MarkdownIt({ html: false, linkify: true, breaks: false })

const activeCategory = computed(() => (route.params.category as string) || store.categories[0]?.slug || 'getting-started')
const activeSlug = computed(() => (route.params.slug as string) || store.categories.find((c)=>c.slug===activeCategory.value)?.articles[0]?.slug || '')
const activeArticle = computed(() => store.getArticleBySlug(activeCategory.value, activeSlug.value) || store.articles[0])
const rendered = computed(() => DOMPurify.sanitize(md.render(activeArticle.value?.content || '# Not found')))
const filtered = computed(() => q.value ? store.searchDocs(q.value) : [])

watch(() => route.params, () => { /* reactive via computed */ }, { immediate: true })

function openArticle(categorySlug: string, slug: string) {
  router.push(`/docs/${categorySlug}/${slug}`)
  q.value = ''
}
</script>
<template>
  <div class="page">
    <div class="page-head">
      <div>
        <h1>Documentation</h1><p class="muted">
          Beginner-friendly Linux security guides. All command examples are for authorized systems only.
        </p>
      </div>
    </div>
    <div class="layout">
      <aside class="sidebar">
        <input
          v-model="q"
          class="input"
          placeholder="Search docs..."
        >
        <div
          v-if="q"
          class="search-results"
        >
          <button
            v-for="a in filtered"
            :key="a.categorySlug+a.slug"
            class="result"
            @click="openArticle(a.categorySlug,a.slug)"
          >
            <span class="r-title">{{ a.title }}</span>
            <span class="muted small">{{ a.category }}</span>
          </button>
          <div
            v-if="filtered.length===0"
            class="muted small pad"
          >
            No results.
          </div>
        </div>
        <div
          v-else
          class="cats"
        >
          <details
            v-for="cat in store.categories"
            :key="cat.slug"
            :open="cat.slug===activeCategory"
            class="cat"
          >
            <summary class="cat-title">
              {{ cat.title }} <span class="muted small">{{ cat.articles.length }}</span>
            </summary>
            <button
              v-for="art in cat.articles"
              :key="art.slug"
              class="art-link"
              :class="{active: activeCategory===cat.slug && activeSlug===art.slug}"
              @click="openArticle(cat.slug, art.slug)"
            >
              {{ art.title }}
            </button>
          </details>
        </div>
      </aside>

      <BaseCard class="content">
        <template #header>
          <div class="content-head">
            <div>
              <div class="muted small">
                {{ activeArticle?.category }}
              </div>
              <h2>{{ activeArticle?.title }}</h2>
            </div>
            <BaseBadge variant="neutral">
              {{ activeArticle?.readingTime }} min read
            </BaseBadge>
          </div>
        </template>
        <div
          class="prose"
          v-html="rendered"
        />
        <div
          v-if="activeArticle?.related?.length"
          class="related"
        >
          <h4>Related</h4>
          <div class="related-links">
            <button
              v-for="slug in activeArticle.related"
              :key="slug"
              class="rel"
              @click="() => { const a = store.articles.find(x=>x.slug===slug); if(a) openArticle(a.categorySlug,a.slug) }"
            >
              {{ store.articles.find(x=>x.slug===slug)?.title || slug }}
            </button>
          </div>
        </div>
      </BaseCard>
    </div>
  </div>
</template>
<style scoped>
.page{width:100%;max-width:1280px;margin:0 auto}
.page-head h1{margin:0 0 4px;color:var(--text)}
.layout{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:16px;align-items:start}
.sidebar{position:sticky;top:76px}
.input{width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:8px;margin-bottom:10px;background:var(--surface);color:var(--text)}
.cats{display:flex;flex-direction:column;gap:8px}
.cat{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:8px 10px}
.cat-title{cursor:pointer;font-weight:700;display:flex;justify-content:space-between;align-items:center;list-style:none}
.cat-title::-webkit-details-marker{display:none}
.art-link{display:block;width:100%;text-align:left;padding:8px 8px;margin-top:4px;border:0;background:transparent;border-radius:6px;color:var(--text-muted);cursor:pointer;font-size:.9rem}
.art-link:hover{background:var(--surface-2);color:var(--text)}
.art-link.active{background:var(--primary-soft);color:var(--primary);font-weight:600}
.content-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap}
.content-head h2{margin:4px 0 0;color:var(--text)}
.muted{color:var(--text-muted)}
.prose{line-height:1.75;color:var(--text-muted)}
.prose :deep(h1){font-size:1.6rem;margin:0 0 8px;color:var(--text)}
.prose :deep(h2){font-size:1.15rem;margin:22px 0 8px;color:var(--text)}
.prose :deep(h3){font-size:1rem;margin:16px 0 6px;color:var(--text)}
.prose :deep(p){margin:0 0 12px}
.prose :deep(ul),.prose :deep(ol){padding-left:20px;margin:0 0 12px}
.prose :deep(code){background:var(--surface-2);color:var(--text);padding:2px 5px;border-radius:4px;font-family:ui-monospace,Consolas,monospace;font-size:.88em}
.prose :deep(pre){background:#0f172a;color:#e2e8f0;padding:14px;border-radius:10px;overflow:auto;margin:10px 0 14px}
.prose :deep(pre code){background:transparent;padding:0;color:inherit}
.prose :deep(table){display:block;max-width:100%;overflow-x:auto}
.prose :deep(a){color:var(--primary)}
.related{margin-top:20px;padding-top:14px;border-top:1px solid var(--border)}
.related h4{margin:0 0 8px;color:var(--text)}
.related-links{display:flex;gap:8px;flex-wrap:wrap}
.rel{padding:6px 10px;border-radius:999px;border:1px solid var(--border);background:var(--surface-2);color:var(--primary);cursor:pointer;font-size:.85rem}
.search-results{display:flex;flex-direction:column;gap:6px}
.result{text-align:left;padding:10px;border:1px solid var(--border);border-radius:8px;background:var(--surface);cursor:pointer}
.r-title{display:block;font-size:.9rem;font-weight:600;color:var(--text)}
.small{font-size:.8rem}.pad{padding:8px}
@media (max-width:1000px){.layout{grid-template-columns:1fr}.sidebar{position:static}}
@media (max-width:600px){
  .content-head{align-items:flex-start}
  .content-head h2{font-size:1.2rem}
  .content :deep(.card-header){padding:14px}
  .content :deep(.card-body){padding:14px}
  .prose :deep(pre){max-width:100%;white-space:pre;overscroll-behavior-x:contain}
}
</style>
