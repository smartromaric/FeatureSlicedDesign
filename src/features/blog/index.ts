/**
 * API publique de la feature Blog
 * Tous les exports de la feature passent par ici
 */

// Components
export { ArticleCard } from './components/ArticleCard';

// Hooks
export { useBlog } from './hooks/useBlog';

// Types
export type { Article, CreateArticleDTO } from './types/article.types';

// API (optionnel, généralement on n'exporte pas directement)
// export { blogApi } from './api/blogApi';
