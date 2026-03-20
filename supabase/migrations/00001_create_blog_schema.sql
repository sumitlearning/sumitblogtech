/*
# Create Blog Schema

## 1. New Tables

### profiles
- `id` (uuid, primary key, references auth.users)
- `username` (text, unique)
- `email` (text, unique)
- `role` (user_role enum: 'user', 'admin')
- `created_at` (timestamptz, default: now())

### categories
- `id` (uuid, primary key, default: gen_random_uuid())
- `name` (text, unique, not null)
- `slug` (text, unique, not null)
- `description` (text)
- `created_at` (timestamptz, default: now())

### articles
- `id` (uuid, primary key, default: gen_random_uuid())
- `title` (text, not null)
- `slug` (text, unique, not null)
- `content` (text, not null)
- `excerpt` (text)
- `category_id` (uuid, references categories)
- `author_id` (uuid, references profiles)
- `featured_image` (text)
- `published` (boolean, default: false)
- `published_at` (timestamptz)
- `created_at` (timestamptz, default: now())
- `updated_at` (timestamptz, default: now())

## 2. Security

- Enable RLS on all tables
- Public read access for published articles and categories
- Admins have full access to all tables
- Users can only modify their own profiles (limited fields)
- First registered user becomes admin automatically

## 3. Initial Data

- Insert 8 default categories for the blog
*/

-- Create user role enum
CREATE TYPE user_role AS ENUM ('user', 'admin');

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE,
  email text UNIQUE,
  role user_role DEFAULT 'user'::user_role NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create articles table
CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content text NOT NULL,
  excerpt text,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  author_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  featured_image text,
  published boolean DEFAULT false,
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'admin'::user_role
  );
$$;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Admins have full access to profiles" ON profiles
  FOR ALL USING (is_admin(auth.uid()));

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (role IS NOT DISTINCT FROM (SELECT role FROM profiles WHERE id = auth.uid()));

-- Categories policies (public read, admin write)
CREATE POLICY "Categories are viewable by everyone" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage categories" ON categories
  FOR ALL USING (is_admin(auth.uid()));

-- Articles policies (public read for published, admin full access)
CREATE POLICY "Published articles are viewable by everyone" ON articles
  FOR SELECT USING (published = true OR is_admin(auth.uid()));

CREATE POLICY "Admins can manage all articles" ON articles
  FOR ALL USING (is_admin(auth.uid()));

-- Trigger to handle new user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_count int;
BEGIN
  IF OLD IS DISTINCT FROM NULL AND OLD.confirmed_at IS NULL AND NEW.confirmed_at IS NOT NULL THEN
    SELECT COUNT(*) INTO user_count FROM profiles;
    
    INSERT INTO profiles (id, username, email, role)
    VALUES (
      NEW.id,
      SPLIT_PART(NEW.email, '@', 1),
      NEW.email,
      CASE WHEN user_count = 0 THEN 'admin'::user_role ELSE 'user'::user_role END
    );
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users;
CREATE TRIGGER on_auth_user_confirmed
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Insert default categories
INSERT INTO categories (name, slug, description) VALUES
  ('Technology', 'technology', 'Latest technology trends and innovations'),
  ('Innovation', 'innovation', 'Innovative ideas and breakthrough solutions'),
  ('AI', 'ai', 'Artificial Intelligence and machine learning'),
  ('Automation', 'automation', 'Automation tools and processes'),
  ('Website Design and Development', 'website-design-development', 'Web design and development best practices'),
  ('Website Enhancements', 'website-enhancements', 'Tips for improving website performance'),
  ('SEO', 'seo', 'Search Engine Optimization strategies'),
  ('Marketing', 'marketing', 'Digital marketing and growth strategies');

-- Function to update article updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_articles_updated_at BEFORE UPDATE ON articles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();