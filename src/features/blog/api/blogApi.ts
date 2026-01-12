/**
 * API Client pour Blog
 * Feature isolée - Gère uniquement les articles de blog
 */

import { apiClient } from '@/shared/api/client';
import type { Article, CreateArticleDTO } from '../types/article.types';

// API publique simple (simulation)
const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Introduction à Feature-Sliced Design',
    content: 'Feature-Sliced Design est une méthodologie...',
    author: 'John Doe',
    category: 'Architecture',
    published: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Quand utiliser FSD ?',
    content: 'FSD est idéal pour les applications complexes...',
    author: 'Jane Smith',
    category: 'Best Practices',
    published: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const blogApi = {
  /**
   * Récupère tous les articles
   */
  getAll: async (): Promise<Article[]> => {
    // Simule un appel API
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_ARTICLES;
  },

  /**
   * Récupère un article par ID
   */
  getById: async (id: string): Promise<Article> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const article = MOCK_ARTICLES.find((a) => a.id === id);
    if (!article) throw new Error('Article not found');
    return article;
  },

  /**
   * Crée un nouvel article
   */
  create: async (data: CreateArticleDTO): Promise<Article> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newArticle: Article = {
      id: String(MOCK_ARTICLES.length + 1),
      ...data,
      author: 'Current User',
      published: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    MOCK_ARTICLES.push(newArticle);
    return newArticle;
  },
};
