import type { ArticleWithDetails, Category, ArticleFormData } from '@/types/types';
import articlesData from '@/data/articles.json';
import categoriesData from '@/data/categories.json';

// Admin credentials from environment variables (secure)
const ADMIN_CREDENTIALS = {
  username: import.meta.env.VITE_ADMIN_USERNAME || 'admin',
  password: import.meta.env.VITE_ADMIN_PASSWORD || 'admin123',
  email: import.meta.env.VITE_ADMIN_EMAIL || 'admin@example.com',
  name: import.meta.env.VITE_ADMIN_NAME || 'Admin User',
};

// In-memory storage (simulates database)
let articles: ArticleWithDetails[] = articlesData as ArticleWithDetails[];
let categories: Category[] = categoriesData as Category[];

// Helper function to generate unique ID
const generateId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

// Helper function to generate slug from title
const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Helper function to get category by ID
const getCategoryById = (categoryId: string): Category | undefined => {
  return categories.find(cat => cat.id === categoryId);
};

// Helper function to enrich article with category details
const enrichArticle = (article: any): ArticleWithDetails => {
  const category = getCategoryById(article.category_id);
  return {
    ...article,
    category: category || null,
  };
};

// Articles API
export const articlesApi = {
  // Get all published articles
  getPublishedArticles: async (): Promise<ArticleWithDetails[]> => {
    await new Promise(resolve => setTimeout(resolve, 100)); // Simulate network delay
    const now = new Date().toISOString();
    return articles
      .filter(article => article.published_at && article.published_at <= now)
      .sort((a, b) => new Date(b.published_at!).getTime() - new Date(a.published_at!).getTime())
      .map(enrichArticle);
  },

  // Get all articles (including drafts) - Admin only
  getAllArticles: async (): Promise<ArticleWithDetails[]> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return articles
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .map(enrichArticle);
  },

  // Get article by slug
  getArticleBySlug: async (slug: string): Promise<ArticleWithDetails | null> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    const article = articles.find(a => a.slug === slug);
    return article ? enrichArticle(article) : null;
  },

  // Get article by ID
  getArticleById: async (id: string): Promise<ArticleWithDetails | null> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    const article = articles.find(a => a.id === id);
    return article ? enrichArticle(article) : null;
  },

  // Get articles by category
  getArticlesByCategory: async (categorySlug: string): Promise<ArticleWithDetails[]> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    const category = categories.find(c => c.slug === categorySlug);
    if (!category) return [];

    const now = new Date().toISOString();
    return articles
      .filter(article => 
        article.category_id === category.id && 
        article.published_at && 
        article.published_at <= now
      )
      .sort((a, b) => new Date(b.published_at!).getTime() - new Date(a.published_at!).getTime())
      .map(enrichArticle);
  },

  // Search articles
  searchArticles: async (query: string): Promise<ArticleWithDetails[]> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    const searchTerm = query.toLowerCase();
    const now = new Date().toISOString();

    return articles
      .filter(article => {
        if (!article.published_at || article.published_at > now) return false;
        
        return (
          article.title.toLowerCase().includes(searchTerm) ||
          article.excerpt?.toLowerCase().includes(searchTerm) ||
          article.content.toLowerCase().includes(searchTerm)
        );
      })
      .sort((a, b) => new Date(b.published_at!).getTime() - new Date(a.published_at!).getTime())
      .map(enrichArticle);
  },

  // Create article
  createArticle: async (data: ArticleFormData): Promise<ArticleWithDetails> => {
    await new Promise(resolve => setTimeout(resolve, 100));

    const now = new Date().toISOString();
    const slug = data.slug || generateSlug(data.title);

    // Check if slug already exists
    if (articles.some(a => a.slug === slug)) {
      throw new Error('An article with this slug already exists');
    }

    const newArticle: any = {
      id: generateId(),
      title: data.title,
      slug,
      excerpt: data.excerpt || '',
      content: data.content,
      featured_image: data.featured_image || '',
      category_id: data.category_id,
      author_id: null,
      published: data.published || false,
      published_at: data.published_at || null,
      created_at: now,
      updated_at: now,
    };

    articles.unshift(newArticle);
    return enrichArticle(newArticle);
  },

  // Update article
  updateArticle: async (id: string, data: Partial<ArticleFormData>): Promise<ArticleWithDetails> => {
    await new Promise(resolve => setTimeout(resolve, 100));

    const index = articles.findIndex(a => a.id === id);
    if (index === -1) {
      throw new Error('Article not found');
    }

    const article = articles[index];
    const now = new Date().toISOString();

    // If slug is being changed, check for duplicates
    if (data.slug && data.slug !== article.slug) {
      if (articles.some(a => a.slug === data.slug && a.id !== id)) {
        throw new Error('An article with this slug already exists');
      }
    }

    const updatedArticle = {
      ...article,
      ...data,
      updated_at: now,
    };

    articles[index] = updatedArticle;
    return enrichArticle(updatedArticle);
  },

  // Delete article
  deleteArticle: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 100));

    const index = articles.findIndex(a => a.id === id);
    if (index === -1) {
      throw new Error('Article not found');
    }

    articles.splice(index, 1);
  },
};

// Categories API
export const categoriesApi = {
  // Get all categories
  getCategories: async (): Promise<Category[]> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return [...categories];
  },

  // Get category by slug
  getCategoryBySlug: async (slug: string): Promise<Category | null> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return categories.find(c => c.slug === slug) || null;
  },

  // Get category by ID
  getCategoryById: async (id: string): Promise<Category | null> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return categories.find(c => c.id === id) || null;
  },

  // Create category
  createCategory: async (data: { name: string; slug?: string; description?: string }): Promise<Category> => {
    await new Promise(resolve => setTimeout(resolve, 100));

    const now = new Date().toISOString();
    const slug = data.slug || generateSlug(data.name);

    // Check if slug already exists
    if (categories.some(c => c.slug === slug)) {
      throw new Error('A category with this slug already exists');
    }

    const newCategory: Category = {
      id: generateId(),
      name: data.name,
      slug,
      description: data.description || null,
      created_at: now,
    };

    categories.push(newCategory);
    return newCategory;
  },

  // Update category
  updateCategory: async (id: string, data: Partial<{ name: string; slug: string; description: string }>): Promise<Category> => {
    await new Promise(resolve => setTimeout(resolve, 100));

    const index = categories.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Category not found');
    }

    const category = categories[index];

    // If slug is being changed, check for duplicates
    if (data.slug && data.slug !== category.slug) {
      if (categories.some(c => c.slug === data.slug && c.id !== id)) {
        throw new Error('A category with this slug already exists');
      }
    }

    const updatedCategory = {
      ...category,
      ...data,
    };

    categories[index] = updatedCategory;
    return updatedCategory;
  },

  // Delete category
  deleteCategory: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 100));

    const index = categories.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Category not found');
    }

    // Check if any articles use this category
    const articlesUsingCategory = articles.filter(a => a.category_id === id);
    if (articlesUsingCategory.length > 0) {
      throw new Error(`Cannot delete category. ${articlesUsingCategory.length} article(s) are using it.`);
    }

    categories.splice(index, 1);
  },
};

// Auth API
export const authApi = {
  // Login
  login: async (username: string, password: string): Promise<{ success: boolean; user?: any }> => {
    await new Promise(resolve => setTimeout(resolve, 100));

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      return {
        success: true,
        user: {
          id: '1',
          username: ADMIN_CREDENTIALS.username,
          email: ADMIN_CREDENTIALS.email,
          name: ADMIN_CREDENTIALS.name,
          role: 'admin',
        },
      };
    }

    return { success: false };
  },

  // Check if user is logged in
  isAuthenticated: (): boolean => {
    const user = localStorage.getItem('admin_user');
    return !!user;
  },

  // Get current user
  getCurrentUser: (): any | null => {
    const user = localStorage.getItem('admin_user');
    return user ? JSON.parse(user) : null;
  },

  // Logout
  logout: (): void => {
    localStorage.removeItem('admin_user');
  },
};

// Export all APIs
export default {
  articles: articlesApi,
  categories: categoriesApi,
  auth: authApi,
};
