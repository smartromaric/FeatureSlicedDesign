/**
 * Composant ArticleCard
 * Feature Blog - Composant isolé
 */

'use client';

import type { Article } from '../../types/article.types';

interface ArticleCardProps {
  article: Article;
}

export const ArticleCard = ({ article }: ArticleCardProps) => {
  return (
    <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white">
      <div className="mb-2">
        <span className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-800">
          {article.category}
        </span>
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{article.title}</h3>
      <p className="text-gray-600 mb-4 line-clamp-3">{article.content}</p>
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>Par {article.author}</span>
        <span>{new Date(article.createdAt).toLocaleDateString('fr-FR')}</span>
      </div>
    </div>
  );
};
