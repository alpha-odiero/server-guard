import { defineStore } from 'pinia'
import { allArticles, docCategories } from '@/data/docs'
import type { DocArticle } from '@/types/documentation'

export const useDocumentationStore = defineStore('documentation', {
  state: () => ({ categories: docCategories, articles: allArticles as DocArticle[], query: '' }),
  getters: {
    filteredArticles(state): DocArticle[] {
      const q = state.query.trim().toLowerCase()
      if (!q) return state.articles
      return state.articles.filter((a) =>
        [a.title, a.description, a.category, a.content].join(' ').toLowerCase().includes(q),
      )
    },
  },
  actions: {
    setQuery(q: string) { this.query = q },
    getByCategory(slug: string) { return this.articles.filter((a) => a.categorySlug === slug) },
    getArticleBySlug(category: string, slug: string) {
      return this.articles.find((a) => a.categorySlug === category && a.slug === slug)
    },
    searchDocs(q: string) {
      const s = q.trim().toLowerCase()
      if (!s) return []
      return this.articles.filter((a) => (a.title + ' ' + a.description + ' ' + a.content).toLowerCase().includes(s)).slice(0, 20)
    },
  },
})
