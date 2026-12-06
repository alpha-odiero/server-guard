import { allArticles, docCategories } from '@/data/docs'
export function getAllArticles() { return allArticles }
export function getCategories() { return docCategories }
export function getArticle(category: string, slug: string) {
  return allArticles.find((a) => a.categorySlug === category && a.slug === slug)
}
