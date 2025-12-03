import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import articlesData from '../src/data/articles.json';

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
config({ path: resolve(__dirname, '../.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL!;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase credentials in .env file');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function migrateArticles() {
  console.log('Starting article migration...');
  console.log(`Found ${articlesData.length} articles to migrate`);

  try {
    // Transform articles to match database schema (exclude id, let database auto-generate)
    const articles = articlesData.map((article) => ({
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt || null,
      content: article.content,
      featured_image: article.featured_image || null,
      category_id: article.category_id ? parseInt(article.category_id) : null,
      author_id: null,
      published: article.published ?? true,
      published_at: article.published_at || null,
    }));

    // Insert articles in batches of 5 to avoid size limits
    const batchSize = 5;
    for (let i = 0; i < articles.length; i += batchSize) {
      const batch = articles.slice(i, i + batchSize);
      console.log(`Inserting batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(articles.length / batchSize)}...`);

      const { data, error } = await supabase
        .from('articles')
        .insert(batch)
        .select();

      if (error) {
        console.error(`Error inserting batch:`, error);
        throw error;
      }

      console.log(`✓ Inserted ${batch.length} articles`);
    }

    console.log('\n✅ Migration completed successfully!');
    console.log(`Total articles migrated: ${articles.length}`);
  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    process.exit(1);
  }
}

migrateArticles();
