/*
# Fix Schema Types

## Overview
Drop and recreate tables with correct data types:
- articles.id: bigserial (not uuid)
- categories.id: bigserial (not uuid)
- category_id: bigint (not uuid)

## Changes
- Drop existing articles table
- Drop existing categories table
- Recreate with correct integer types
*/

-- Drop existing tables
DROP TABLE IF EXISTS articles CASCADE;
DROP TABLE IF EXISTS categories CASCADE;

-- Create categories table with bigserial id
CREATE TABLE categories (
  id bigserial PRIMARY KEY,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create articles table with bigserial id and bigint category_id
CREATE TABLE articles (
  id bigserial PRIMARY KEY,
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text,
  content text NOT NULL,
  featured_image text,
  category_id bigint REFERENCES categories(id) ON DELETE SET NULL,
  author_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  published boolean DEFAULT false,
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_category_id ON articles(category_id);
CREATE INDEX idx_articles_published ON articles(published);
CREATE INDEX idx_articles_published_at ON articles(published_at DESC);
CREATE INDEX idx_categories_slug ON categories(slug);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for categories
CREATE POLICY "Public can view categories" ON categories
  FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Admins can manage categories" ON categories
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

-- RLS Policies for articles
CREATE POLICY "Public can view published articles" ON articles
  FOR SELECT TO anon, authenticated USING (published = true);

CREATE POLICY "Admins have full access to articles" ON articles
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

-- Create trigger for updated_at
CREATE TRIGGER set_updated_at_articles
  BEFORE UPDATE ON articles
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

-- Create trigger for published_at
CREATE TRIGGER set_published_at_trigger
  BEFORE UPDATE ON articles
  FOR EACH ROW
  EXECUTE FUNCTION set_published_at();

-- Insert categories
INSERT INTO categories (name, slug, description, created_at) VALUES
('Technology', 'technology', 'Latest technology trends and innovations', '2025-01-01T00:00:00.000Z'),
('Innovation', 'innovation', 'Innovative ideas and breakthrough solutions', '2025-01-01T00:00:00.000Z'),
('AI', 'ai', 'Artificial Intelligence and machine learning', '2025-01-01T00:00:00.000Z'),
('Automation', 'automation', 'Automation tools and techniques', '2025-01-01T00:00:00.000Z'),
('Website Design and Development', 'website-design-development', 'Web design and development best practices', '2025-01-01T00:00:00.000Z'),
('Website Enhancements', 'website-enhancements', 'Tips to improve and enhance your website', '2025-01-01T00:00:00.000Z'),
('SEO', 'seo', 'Search Engine Optimization strategies', '2025-01-01T00:00:00.000Z'),
('Marketing', 'marketing', 'Digital marketing and growth strategies', '2025-01-01T00:00:00.000Z');