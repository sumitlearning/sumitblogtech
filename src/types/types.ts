// Re-export database types for backward compatibility
export type {
  Category,
  Article,
  Profile,
  CreateArticle,
  UpdateArticle,
  CreateCategory,
  UpdateCategory,
  ArticleWithCategory,
} from './database';

// Legacy type aliases
export type UserRole = 'user' | 'admin';
export type ArticleWithDetails = import('./database').ArticleWithCategory;

// Form data type for article editor
export interface ArticleFormData {
  title: string;
  slug?: string;
  content: string;
  excerpt?: string;
  category_id: number;
  featured_image?: string;
  published: boolean;
  published_at?: string;
}
