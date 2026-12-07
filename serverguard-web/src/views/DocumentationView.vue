<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import MarkdownIt from 'markdown-it'
import DOMPurify from 'dompurify'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'
import { useDocumentationStore } from '@/stores/documentation.store'
import { setPageSeo } from '@/utils/seo'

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

watch(() => route.params, () => {
  const article = activeArticle.value
  if (article) {
    setPageSeo({
      title: article.title,
      description: article.description,
      path: `/docs/${activeCategory.value}/${activeSlug.value}`,
      type: 'article',
    })
  }
}, { immediate: true })

function openArticle(categorySlug: string, slug: string) {
  router.push(`/docs/${categorySlug}/${slug}`)
  q.value = ''
}
</script>
<template>
  <div class="page">
    <div class="page-head">
      <div class="breadcrumbs">
        <RouterLink to="/">Home</RouterLink><span>/</span><span>Documentation</span>
      </div>
      <div class="page-head-row">
        <div>
          <h1>Documentation</h1>
          <p class="muted">
            Beginner-friendly Linux security guides. All command examples are for authorized systems only.
          </p>
        </div>
        <span class="head-badge">Technical Library</span>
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
        <style scoped>
          .page{width:100%;max-width:1320px;margin:0 auto;padding:0 24px 40px}
          .page-head{padding:28px 0 24px;border-bottom:1px solid #E7EBF0;margin-bottom:28px}
          .breadcrumbs{display:flex;align-items:center;gap:8px;font-size:13px;color:#67696B;margin-bottom:14px;font-weight:600}
          .breadcrumbs a{color:#007EA8;text-decoration:none}.breadcrumbs a:hover{text-decoration:underline;text-underline-offset:3px}
          .breadcrumbs span{color:#9FA3A7}
          .page-head-row{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;flex-wrap:wrap}
          .page-head h1{margin:0 0 8px;color:#0D274D;font-size:clamp(2rem,3.6vw,2.9rem)}
          .head-badge{align-self:flex-start;display:inline-block;background:#E7F6FB;color:#005073;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:7px 12px;border-radius:999px;border:1px solid #C8E9F4}
          .layout{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:28px;align-items:start}
          .sidebar{position:sticky;top:116px;background:#F7F9FB;border:1px solid #D8DDE3;padding:18px 16px 24px;max-height:calc(100vh - 136px);overflow:auto}
          .input{width:100%;padding:11px 13px;border:1px solid #D8DDE3;border-radius:4px;margin-bottom:16px;background:#fff;color:#1B1C1D;font-size:15px}
          .input:focus{outline:2px solid #00BCEB;outline-offset:-1px;border-color:#00BCEB}
          .cats{display:flex;flex-direction:column;gap:4px}
          .cat{padding:2px 0;border-bottom:1px solid #E7EBF0}
          .cat:last-child{border-bottom:0}
          .cat-title{cursor:pointer;font-weight:700;display:flex;justify-content:space-between;align-items:center;list-style:none;padding:12px 6px;color:#0D274D;font-size:14px}
          .cat-title:hover{color:#007EA8}
          .cat-title::-webkit-details-marker{display:none}
          .art-link{display:block;width:100%;text-align:left;padding:9px 8px 9px 14px;border:0;background:transparent;border-left:2px solid transparent;color:#58595B;cursor:pointer;font-size:14px;line-height:1.5}
          .art-link:hover{background:#EEF3F7;color:#0D274D}
          .art-link.active{background:#E7F6FB;color:#005073;font-weight:700;border-left-color:#00BCEB}
          .content-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap}
          .content-head h2{margin:4px 0 0;color:#0D274D;font-size:clamp(1.7rem,2.6vw,2.2rem)}
          .content-head :deep(.card-title){font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#007EA8;margin-bottom:6px}
          .muted{color:#67696B}
          .prose{line-height:1.8;color:#4A4C4E;font-size:16px;max-width:820px}
          .prose :deep(h1){font-size:2rem;margin:0 0 12px;color:#0D274D;padding-bottom:12px;border-bottom:2px solid #E7EBF0}
          .prose :deep(h2){font-size:1.55rem;margin:34px 0 12px;color:#0D274D;padding-bottom:9px;border-bottom:1px solid #E7EBF0}
          .prose :deep(h3){font-size:1.22rem;margin:24px 0 8px;color:#0D274D}
          .prose :deep(p){margin:0 0 15px}
          .prose :deep(ul),.prose :deep(ol){padding-left:24px;margin:0 0 16px}
          .prose :deep(li){margin-bottom:6px}
          .prose :deep(code){background:#EEF3F7;color:#005073;padding:2px 6px;border-radius:3px;font-family:var(--font-mono);font-size:.88em}
          .prose :deep(pre){background:#0F2A3D;color:#D7E9F4;padding:18px;border-radius:4px;overflow:auto;margin:12px 0 18px;border:1px solid #1E3F5C}
          .prose :deep(pre code){background:transparent;padding:0;color:inherit}
          .prose :deep(table){display:block;max-width:100%;overflow-x:auto;border-collapse:collapse;margin:0 0 18px}
          .prose :deep(th),.prose :deep(td){border:1px solid #D8DDE3;padding:10px 12px;text-align:left}
          .prose :deep(th){background:#EEF3F7;color:#0D274D}
          .prose :deep(a){color:#007EA8;text-decoration:underline;text-underline-offset:3px}
          .related{margin-top:28px;padding-top:20px;border-top:1px solid #E7EBF0}
          .related h4{margin:0 0 10px;color:#0D274D;font-size:13px;letter-spacing:.06em;text-transform:uppercase}
          .related-links{display:flex;gap:8px;flex-wrap:wrap}
          .rel{padding:7px 12px;border-radius:999px;border:1px solid #D8DDE3;background:#F7F9FB;color:#007EA8;cursor:pointer;font-size:14px;font-weight:600}
          .rel:hover{border-color:#00BCEB;background:#E7F6FB}
          .search-results{display:flex;flex-direction:column;gap:6px}
          .result{text-align:left;padding:11px;border:1px solid #D8DDE3;border-radius:4px;background:#fff;cursor:pointer}
          .result:hover{border-color:#00BCEB;background:#E7F6FB}
          .r-title{display:block;font-size:14px;font-weight:700;color:#0D274D}
          .small{font-size:12.5px}.pad{padding:10px}
          @media (max-width:1040px){.layout{grid-template-columns:1fr;gap:20px}.sidebar{position:static;max-height:none}.page{padding:0 18px 32px}}
          @media (max-width:600px){.content :deep(.card-header){padding:16px}.content :deep(.card-body){padding:16px}.prose :deep(pre){white-space:pre;max-width:100%;overscroll-behavior-x:contain}.prose{font-size:15px}}
        </style>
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
