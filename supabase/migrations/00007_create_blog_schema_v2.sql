/*
# Create Blog Database Schema

## Overview
This migration creates the complete database schema for the Sumit TechBlog application,
including categories, articles, and admin user management.

## Tables Created

### 1. profiles
User profiles with admin role support.
- `id` (uuid, primary key, references auth.users)
- `email` (text, unique, not null)
- `full_name` (text)
- `role` (user_role enum: 'user' or 'admin', default 'user')
- `created_at` (timestamptz, default now())
- `updated_at` (timestamptz, default now())

### 2. categories
Blog post categories.
- `id` (bigserial, primary key)
- `name` (text, not null)
- `slug` (text, unique, not null)
- `description` (text)
- `created_at` (timestamptz, default now())

### 3. articles
Blog articles/posts.
- `id` (bigserial, primary key)
- `title` (text, not null)
- `slug` (text, unique, not null)
- `excerpt` (text)
- `content` (text, not null)
- `featured_image` (text)
- `category_id` (bigint, references categories)
- `author_id` (uuid, references profiles)
- `published` (boolean, default false)
- `published_at` (timestamptz)
- `created_at` (timestamptz, default now())
- `updated_at` (timestamptz, default now())

## Security

### Row Level Security (RLS)
- **profiles**: Admins have full access, users can view all profiles
- **categories**: Public read access, admins can modify
- **articles**: Public can read published articles, admins have full access

### Helper Functions
- `is_admin(uuid)`: Check if user has admin role
- `handle_updated_at()`: Automatically update updated_at timestamp

## Indexes
- articles: slug, category_id, published, published_at
- categories: slug

## Notes
- All timestamps use timestamptz for timezone support
- Slugs are unique for URL-friendly access
- Admin role is managed through profiles table
- Public users can only read published articles
*/

-- Create user role enum (if not exists)
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM ('user', 'admin');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  role user_role DEFAULT 'user'::user_role NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id bigserial PRIMARY KEY,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create articles table
CREATE TABLE IF NOT EXISTS articles (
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
CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
CREATE INDEX IF NOT EXISTS idx_articles_category_id ON articles(category_id);
CREATE INDEX IF NOT EXISTS idx_articles_published ON articles(published);
CREATE INDEX IF NOT EXISTS idx_articles_published_at ON articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Admins have full access to profiles" ON profiles;
DROP POLICY IF EXISTS "Users can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Public can view categories" ON categories;
DROP POLICY IF EXISTS "Admins can manage categories" ON categories;
DROP POLICY IF EXISTS "Public can view published articles" ON articles;
DROP POLICY IF EXISTS "Admins have full access to articles" ON articles;

-- Create helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'admin'::user_role
  );
$$;

-- Create function to handle updated_at
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop existing triggers if they exist
DROP TRIGGER IF EXISTS set_updated_at_profiles ON profiles;
DROP TRIGGER IF EXISTS set_updated_at_articles ON articles;
DROP TRIGGER IF EXISTS set_published_at_trigger ON articles;

-- Create triggers for updated_at
CREATE TRIGGER set_updated_at_profiles
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER set_updated_at_articles
  BEFORE UPDATE ON articles
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

-- RLS Policies for profiles
CREATE POLICY "Admins have full access to profiles" ON profiles
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Users can view all profiles" ON profiles
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT TO anon USING (true);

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

-- Create function to automatically set published_at when published changes to true
CREATE OR REPLACE FUNCTION set_published_at()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.published = true AND (OLD.published IS NULL OR OLD.published = false) THEN
    NEW.published_at = now();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_published_at_trigger
  BEFORE UPDATE ON articles
  FOR EACH ROW
  EXECUTE FUNCTION set_published_at();