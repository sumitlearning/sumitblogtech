import { supabase } from './supabase';
import type {
  Article,
  Category,
  CreateArticle,
  UpdateArticle,
  CreateCategory,
  UpdateCategory,
  ArticleWithCategory,
} from '@/types/database';

// Categories API
export const categoriesApi = {
  // Get all categories
  async getAll(): Promise<Category[]> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
    return Array.isArray(data) ? data : [];
  },

  // Alias for backward compatibility
  async getCategories(): Promise<Category[]> {
    return this.getAll();
  },

  // Get category by slug
  async getBySlug(slug: string): Promise<Category | null> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();

    if (error) {
      console.error('Error fetching category:', error);
      return null;
    }
    return data;
  },

  // Get category by ID
  async getById(id: number): Promise<Category | null> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      console.error('Error fetching category:', error);
      return null;
    }
    return data;
  },

  // Create category
  async create(category: CreateCategory): Promise<Category | null> {
    const { data, error} = await supabase
      .from('categories')
      .insert(category)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error creating category:', error);
      throw error;
    }
    return data;
  },

  // Alias for backward compatibility
  async createCategory(category: CreateCategory): Promise<Category | null> {
    return this.create(category);
  },

  // Update category
  async update(id: number, updates: UpdateCategory): Promise<Category | null> {
    const { data, error } = await supabase
      .from('categories')
      .update(updates)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error updating category:', error);
      throw error;
    }
    return data;
  },

  // Alias for backward compatibility
  async updateCategory(id: number, updates: UpdateCategory): Promise<Category | null> {
    return this.update(id, updates);
  },

  // Delete category
  async delete(id: number): Promise<boolean> {
    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting category:', error);
      throw error;
    }
    return true;
  },

  // Alias for backward compatibility
  async deleteCategory(id: number): Promise<boolean> {
    return this.delete(id);
  },
};

// Articles API
export const articlesApi = {
  // Get all published articles with pagination
  async getPublished(page: number = 1, limit: number = 6): Promise<{ articles: ArticleWithCategory[]; total: number }> {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    // Get total count
    const { count } = await supabase
      .from('articles')
      .select('*', { count: 'exact', head: true })
      .eq('published', true);

    // Get articles
    const { data, error } = await supabase
      .from('articles')
      .select(`
        *,
        category:categories(*)
      `)
      .eq('published', true)
      .order('published_at', { ascending: false })
      .range(from, to);

    if (error) {
      console.error('Error fetching articles:', error);
      return { articles: [], total: 0 };
    }

    return {
      articles: Array.isArray(data) ? data : [],
      total: count || 0,
    };
  },

  // Get all articles (admin)
  async getAll(page: number = 1, limit: number = 10): Promise<{ articles: ArticleWithCategory[]; total: number }> {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    // Get total count
    const { count } = await supabase
      .from('articles')
      .select('*', { count: 'exact', head: true });

    // Get articles
    const { data, error } = await supabase
      .from('articles')
      .select(`
        *,
        category:categories(*)
      `)
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) {
      console.error('Error fetching articles:', error);
      return { articles: [], total: 0 };
    }

    return {
      articles: Array.isArray(data) ? data : [],
      total: count || 0,
    };
  },

  // Get articles by category
  async getByCategory(categoryId: number, page: number = 1, limit: number = 6): Promise<{ articles: ArticleWithCategory[]; total: number }> {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    // Get total count
    const { count } = await supabase
      .from('articles')
      .select('*', { count: 'exact', head: true })
      .eq('published', true)
      .eq('category_id', categoryId);

    // Get articles
    const { data, error } = await supabase
      .from('articles')
      .select(`
        *,
        category:categories(*)
      `)
      .eq('published', true)
      .eq('category_id', categoryId)
      .order('published_at', { ascending: false })
      .range(from, to);

    if (error) {
      console.error('Error fetching articles by category:', error);
      return { articles: [], total: 0 };
    }

    return {
      articles: Array.isArray(data) ? data : [],
      total: count || 0,
    };
  },

  // Get article by slug
  async getBySlug(slug: string): Promise<ArticleWithCategory | null> {
    const { data, error } = await supabase
      .from('articles')
      .select(`
        *,
        category:categories(*)
      `)
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();

    if (error) {
      console.error('Error fetching article:', error);
      return null;
    }
    return data;
  },

  // Get article by ID (admin)
  async getById(id: number): Promise<ArticleWithCategory | null> {
    const { data, error } = await supabase
      .from('articles')
      .select(`
        *,
        category:categories(*)
      `)
      .eq('id', id)
      .maybeSingle();

    if (error) {
      console.error('Error fetching article:', error);
      return null;
    }
    return data;
  },

  // Search articles
  async search(query: string, page: number = 1, limit: number = 6): Promise<{ articles: ArticleWithCategory[]; total: number }> {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    // Search in title and excerpt
    const { data, count, error } = await supabase
      .from('articles')
      .select(`
        *,
        category:categories(*)
      `, { count: 'exact' })
      .eq('published', true)
      .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%`)
      .order('published_at', { ascending: false })
      .range(from, to);

    if (error) {
      console.error('Error searching articles:', error);
      return { articles: [], total: 0 };
    }

    return {
      articles: Array.isArray(data) ? data : [],
      total: count || 0,
    };
  },

  // Create article
  async create(article: CreateArticle): Promise<Article | null> {
    const { data, error } = await supabase
      .from('articles')
      .insert(article)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error creating article:', error);
      throw error;
    }
    return data;
  },

  // Update article
  async update(id: number, updates: UpdateArticle): Promise<Article | null> {
    const { data, error } = await supabase
      .from('articles')
      .update(updates)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error updating article:', error);
      throw error;
    }
    return data;
  },

  // Delete article
  async delete(id: number): Promise<boolean> {
    const { error } = await supabase
      .from('articles')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting article:', error);
      throw error;
    }
    return true;
  },

  // Bulk insert articles (for migration)
  async bulkInsert(articles: CreateArticle[]): Promise<Article[]> {
    const { data, error } = await supabase
      .from('articles')
      .insert(articles)
      .select();

    if (error) {
      console.error('Error bulk inserting articles:', error);
      throw error;
    }
    return Array.isArray(data) ? data : [];
  },

  // Backward compatibility aliases
  async getPublishedArticles(): Promise<ArticleWithCategory[]> {
    const result = await this.getPublished(1, 1000);
    return result.articles;
  },

  async getAllArticles(): Promise<ArticleWithCategory[]> {
    const result = await this.getAll(1, 1000);
    return result.articles;
  },

  async getArticlesByCategory(categorySlug: string): Promise<ArticleWithCategory[]> {
    const category = await categoriesApi.getBySlug(categorySlug);
    if (!category) return [];
    const result = await this.getByCategory(category.id, 1, 1000);
    return result.articles;
  },

  async getArticleBySlug(slug: string): Promise<ArticleWithCategory | null> {
    return this.getBySlug(slug);
  },

  async searchArticles(query: string): Promise<ArticleWithCategory[]> {
    const result = await this.search(query, 1, 1000);
    return result.articles;
  },

  async createArticle(article: CreateArticle): Promise<Article | null> {
    return this.create(article);
  },

  async updateArticle(id: number, updates: UpdateArticle): Promise<Article | null> {
    return this.update(id, updates);
  },

  async deleteArticle(id: number): Promise<boolean> {
    return this.delete(id);
  },
};

// Auth API
export const authApi = {
  // Sign in with email and password
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('Error signing in:', error);
      throw error;
    }
    return data;
  },

  // Sign out
  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  },

  // Get current session
  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      console.error('Error getting session:', error);
      return null;
    }
    return data.session;
  },

  // Get current user
  async getUser() {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      console.error('Error getting user:', error);
      return null;
    }
    return data.user;
  },

  // Check if user is admin
  async isAdmin(): Promise<boolean> {
    const user = await this.getUser();
    if (!user) return false;

    const { data, error } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    if (error) {
      console.error('Error checking admin status:', error);
      return false;
    }

    return data?.role === 'admin';
  },

  // Backward compatibility aliases
  async getCurrentUser() {
    return this.getUser();
  },

  async login(email: string, password: string) {
    return this.signIn(email, password);
  },

  async logout() {
    return this.signOut();
  },
};
