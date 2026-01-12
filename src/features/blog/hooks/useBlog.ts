/**
 * Hook pour utiliser la feature Blog
 * API publique de la feature
 */

'use client';

import { useState, useEffect } from 'react';
import { blogApi } from '../api/blogApi';
import type { Article } from '../types/article.types';

export const useBlog = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const data = await blogApi.getAll();
        setArticles(data);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const createArticle = async (data: { title: string; content: string; category: string }) => {
    try {
      const newArticle = await blogApi.create(data);
      setArticles([...articles, newArticle]);
      return newArticle;
    } catch (err) {
      setError((err as Error).message);
      throw err;
    }
  };

  return {
    articles,
    loading,
    error,
    createArticle,
  };
};
