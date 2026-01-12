/**
 * Types pour le domaine Blog
 */

import { BaseEntity } from '@/shared/types/common.types';

export interface Article extends BaseEntity {
  title: string;
  content: string;
  author: string;
  category: string;
  published: boolean;
}

export interface CreateArticleDTO {
  title: string;
  content: string;
  category: string;
}
