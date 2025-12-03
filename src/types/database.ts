// Database types matching Supabase schema

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

export interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  category_id: number | null;
  author_id: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  email: string | null;
  username: string | null;
  role: 'user' | 'admin';
  created_at: string;
  updated_at: string;
}

// Types for creating/updating
export interface CreateArticle {
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  featured_image?: string;
  category_id?: number;
  published?: boolean;
  published_at?: string;
}

export interface UpdateArticle {
  title?: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  featured_image?: string;
  category_id?: number;
  published?: boolean;
  published_at?: string;
}

export interface CreateCategory {
  name: string;
  slug: string;
  description?: string;
}

export interface UpdateCategory {
  name?: string;
  slug?: string;
  description?: string;
}

// Article with category populated
export interface ArticleWithCategory extends Article {
  category?: Category;
  author?: Profile;
}
