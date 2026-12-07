<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { glossary } from '@/data/glossary'
import { ArrowRight, BookOpen, Library, Search } from '@/utils/icons'

const query = ref('')
const category = ref('all')
const letter = ref('all')

const categories = computed(() => ['all', ...Array.from(new Set(glossary.map((item) => item.category))).sort()])
const letters = computed(() => ['all', ...Array.from(new Set(glossary.map((item) => item.term[0].toUpperCase()))).sort()])

const filtered = computed(() => glossary.filter((item) => {
  const term = query.value.trim().toLowerCase()
  const haystack = `${item.term} ${item.definition} ${item.category} ${item.related.join(' ')}`.toLowerCase()
  return (!term || haystack.includes(term))
    && (category.value === 'all' || item.category === category.value)
    && (letter.value === 'all' || item.term[0].toUpperCase() === letter.value)
}).sort((a, b) => a.term.localeCompare(b.term)))

function reset() {
  query.value = ''
  category.value = 'all'
  letter.value = 'all'
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <div>
        <p class="eyebrow">
          Reference
        </p>
        <h1>Linux security glossary</h1>
        <p>Plain-language definitions for the terms used across lessons, labs, projects, and assessments.</p>
      </div>
      <Library :size="54" />
    </header>

    <section class="filters">
      <label class="search">
        <Search :size="18" />
        <input
          v-model="query"
          type="search"
          placeholder="Search terms, definitions, related concepts..."
          aria-label="Search glossary"
        >
      </label>
      <label>
        <span>Category</span>
        <select v-model="category">
          <option
            v-for="item in categories"
            :key="item"
            :value="item"
          >
            {{ item === 'all' ? 'All categories' : item }}
          </option>
        </select>
      </label>
      <button @click="reset">
        Reset
      </button>
    </section>

    <div class="alphabet">
      <button
        v-for="item in letters"
        :key="item"
        :class="{ active: letter === item }"
        @click="letter = item"
      >
        {{ item === 'all' ? 'All' : item }}
      </button>
    </div>

    <div class="section-head">
      <h2>{{ filtered.length }} terms</h2>
      <RouterLink to="/resources">
        Browse resources <ArrowRight :size="15" />
      </RouterLink>
    </div>

    <section class="grid">
      <article
        v-for="item in filtered"
        :key="item.term"
        class="card"
      >
        <div class="card-top">
          <h2>{{ item.term }}</h2>
          <span>{{ item.category }}</span>
        </div>
        <p>{{ item.definition }}</p>
        <div class="related">
          <BookOpen :size="14" />
          <span>Related:</span>
          <span
            v-for="related in item.related.slice(0, 4)"
            :key="related"
          >
            {{ related }}
          </span>
        </div>
      </article>
      <div
        v-if="!filtered.length"
        class="empty"
      >
        No terms match those filters.
      </div>
    </section>
  </div>
</template>

<style scoped>
.page{max-width:1120px;margin:0 auto;display:flex;flex-direction:column;gap:22px}
.page-head{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;padding:10px 0 24px;border-bottom:1px solid var(--border-light)}
.page-head>svg{color:#007EA8;flex-shrink:0}
.eyebrow{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#007EA8;margin:0 0 10px}
h1{font-size:clamp(2rem,4vw,3rem);line-height:1.1;color:#0D274D;margin:0 0 12px}
.page-head p{color:#58595B;line-height:1.7;max-width:780px;margin:0}
.filters{display:grid;grid-template-columns:minmax(260px,1fr) 240px auto;gap:14px;align-items:end;background:#F7F9FB;border:1px solid #D8DDE3;padding:18px}
.filters label{display:flex;flex-direction:column;gap:7px;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#58595B}
.search{flex-direction:row!important;align-items:center;gap:10px!important;background:#fff;border:1px solid #D8DDE3;padding:0 12px}
.search input{flex:1;min-width:0;border:0;outline:0;padding:12px 0;font-size:15px;background:transparent;color:var(--color-text)}
.filters select,.filters button{padding:11px 12px;border:1px solid #D8DDE3;border-radius:4px;background:#fff;color:var(--color-text);font-size:15px}
.filters button{cursor:pointer;font-weight:700;color:#007EA8;border-color:#00BCEB}
.alphabet{display:flex;gap:6px;flex-wrap:wrap}
.alphabet button{min-width:34px;padding:7px 9px;border:1px solid #D8DDE3;background:#fff;color:#58595B;font-weight:800;font-size:12px;border-radius:3px;cursor:pointer}
.alphabet button.active,.alphabet button:hover{background:#007EA8;border-color:#007EA8;color:#fff}
.section-head{display:flex;justify-content:space-between;align-items:center;gap:16px}
.section-head h2{font-size:1.6rem;margin:0;color:#0D274D}
.section-head a{display:inline-flex;align-items:center;gap:7px;color:#007EA8;font-weight:700;text-decoration:none}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.card{background:#fff;border:1px solid #D8DDE3;border-top:4px solid #00BCEB;padding:20px;display:flex;flex-direction:column;gap:11px}
.card-top{display:flex;justify-content:space-between;align-items:flex-start;gap:14px}
.card-top h2{font-size:1.2rem;line-height:1.3;color:#0D274D;margin:0}
.card-top span{font-size:11px;font-weight:800;text-transform:uppercase;color:#005073;background:#E7F6FB;padding:4px 8px;border-radius:999px;white-space:nowrap}
.card p{font-size:14.5px;line-height:1.7;color:#58595B;margin:0}
.related{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:auto;padding-top:12px;border-top:1px solid #E7EBF0;color:#67696B;font-size:12px}
.related svg{color:#007EA8}
.related span:not(:first-of-type){background:#F4F7FA;border:1px solid #E7EBF0;padding:3px 7px;border-radius:3px;color:#58595B}
.empty{grid-column:1/-1;padding:26px;text-align:center;background:#F7F9FB;border:1px dashed #D8DDE3;color:#67696B}
@media(max-width:760px){.page-head>svg{display:none}.filters,.grid{grid-template-columns:1fr}.section-head{align-items:flex-start;flex-direction:column}}
</style>
