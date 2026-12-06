export interface DocArticle {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  description: string;
  order: number;
  readingTime: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  content: string;
  related: string[];
}
export interface DocArticleMeta {
  slug: string; title: string; description: string; order: number; readingTime: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'; tags: string[];
}
export interface DocCategory {
  slug: string; title: string; description: string; icon: string; articles: DocArticleMeta[];
}
