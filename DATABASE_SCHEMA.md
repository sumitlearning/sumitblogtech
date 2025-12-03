# Database Schema Documentation

This document describes the database schema for the Tech Blog application using Supabase (PostgreSQL).

## Overview

The database consists of 3 main tables:
- `profiles` - User profiles and roles
- `categories` - Article categories
- `articles` - Blog articles

## Tables

### 1. profiles

Stores user information and roles.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | uuid | PRIMARY KEY, REFERENCES auth.users(id) | User ID from Supabase Auth |
| email | text | UNIQUE | User's email address |
| username | text | | User's display name |
| role | user_role | NOT NULL, DEFAULT 'user' | User role (user or admin) |
| created_at | timestamptz | DEFAULT now() | Account creation timestamp |
| updated_at | timestamptz | DEFAULT now() | Last update timestamp |

**Indexes:**
- Primary key on `id`
- Unique index on `email`

**Row Level Security (RLS):**
- Enabled
- Admins have full access to all profiles
- Users can view their own profile
- Users can update their own profile (except role field)

**Helper Functions:**
- `is_admin(uid uuid)` - Returns true if user is admin

### 2. categories

Stores article categories.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | bigserial | PRIMARY KEY | Auto-incrementing category ID |
| name | text | NOT NULL | Category display name |
| slug | text | NOT NULL, UNIQUE | URL-friendly category identifier |
| description | text | | Category description |
| created_at | timestamptz | DEFAULT now() | Creation timestamp |

**Indexes:**
- Primary key on `id`
- Unique index on `slug`

**Row Level Security (RLS):**
- Enabled
- Public read access (anyone can view categories)
- Only admins can create, update, or delete categories

**Initial Data:**
8 categories are pre-populated:
- Web Development
- Mobile Development
- DevOps & Cloud
- AI & Machine Learning
- Cybersecurity
- Data Science
- UI/UX Design
- Software Engineering

### 3. articles

Stores blog articles.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | bigserial | PRIMARY KEY | Auto-incrementing article ID |
| title | text | NOT NULL | Article title |
| slug | text | NOT NULL, UNIQUE | URL-friendly article identifier |
| excerpt | text | | Short article summary |
| content | text | NOT NULL | Full article content (Markdown) |
| featured_image | text | | URL to featured image |
| category_id | bigint | REFERENCES categories(id) | Associated category |
| author_id | uuid | REFERENCES profiles(id) | Article author |
| published | boolean | NOT NULL, DEFAULT false | Publication status |
| published_at | timestamptz | | Publication timestamp |
| created_at | timestamptz | DEFAULT now() | Creation timestamp |
| updated_at | timestamptz | DEFAULT now() | Last update timestamp |

**Indexes:**
- Primary key on `id`
- Unique index on `slug`
- Index on `category_id` for faster category filtering
- Index on `published` for faster published article queries
- Index on `published_at` for sorting

**Row Level Security (RLS):**
- Enabled
- Public read access for published articles
- Only admins can create, update, or delete articles

**Triggers:**
- `handle_updated_at()` - Automatically updates `updated_at` on row changes
- `set_published_at()` - Automatically sets `published_at` when article is published

**Initial Data:**
18 articles are pre-populated across various categories.

## Custom Types

### user_role

Enum type for user roles:
- `user` - Regular user
- `admin` - Administrator with full access

## Functions

### is_admin(uid uuid)

Returns boolean indicating if the user is an admin.

```sql
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'admin'
  );
$$;
```

**Usage:**
```sql
SELECT is_admin(auth.uid());
```

### handle_updated_at()

Trigger function that automatically updates the `updated_at` timestamp.

```sql
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
```

**Applied to:**
- `profiles` table
- `articles` table

### set_published_at()

Trigger function that sets `published_at` when an article is published.

```sql
CREATE OR REPLACE FUNCTION set_published_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.published = true AND OLD.published = false THEN
    NEW.published_at = now();
  END IF;
  RETURN NEW;
END;
$$;
```

**Applied to:**
- `articles` table

## Row Level Security Policies

### profiles table

1. **Admins have full access**
   ```sql
   CREATE POLICY "Admins have full access" ON profiles
     FOR ALL TO authenticated USING (is_admin(auth.uid()));
   ```

2. **Users can view own profile**
   ```sql
   CREATE POLICY "Users can view own profile" ON profiles
     FOR SELECT USING (auth.uid() = id);
   ```

3. **Users can update own profile without changing role**
   ```sql
   CREATE POLICY "Users can update own profile without changing role" ON profiles
     FOR UPDATE USING (auth.uid() = id) 
     WITH CHECK (role IS NOT DISTINCT FROM old.role);
   ```

### categories table

1. **Anyone can view categories**
   ```sql
   CREATE POLICY "Anyone can view categories" ON categories
     FOR SELECT TO anon, authenticated USING (true);
   ```

2. **Only admins can manage categories**
   ```sql
   CREATE POLICY "Only admins can manage categories" ON categories
     FOR ALL TO authenticated USING (is_admin(auth.uid()));
   ```

### articles table

1. **Anyone can view published articles**
   ```sql
   CREATE POLICY "Anyone can view published articles" ON articles
     FOR SELECT TO anon, authenticated 
     USING (published = true);
   ```

2. **Admins can view all articles**
   ```sql
   CREATE POLICY "Admins can view all articles" ON articles
     FOR SELECT TO authenticated 
     USING (is_admin(auth.uid()));
   ```

3. **Only admins can manage articles**
   ```sql
   CREATE POLICY "Only admins can manage articles" ON articles
     FOR INSERT, UPDATE, DELETE TO authenticated 
     USING (is_admin(auth.uid()));
   ```

## Relationships

```
profiles (1) ----< (N) articles
  ^                      |
  |                      |
  |                      v
  |              categories (1) ----< (N) articles
  |
  +--- Supabase Auth (auth.users)
```

### Foreign Keys

1. **profiles.id → auth.users.id**
   - Ensures profile is linked to authenticated user
   - Cascade delete when user is deleted

2. **articles.category_id → categories.id**
   - Links article to category
   - Set to NULL if category is deleted

3. **articles.author_id → profiles.id**
   - Links article to author
   - Set to NULL if author is deleted

## Queries

### Common Queries

#### Get all published articles with category

```sql
SELECT 
  a.*,
  c.name as category_name,
  c.slug as category_slug
FROM articles a
LEFT JOIN categories c ON a.category_id = c.id
WHERE a.published = true
ORDER BY a.published_at DESC;
```

#### Get articles by category

```sql
SELECT a.*
FROM articles a
JOIN categories c ON a.category_id = c.id
WHERE c.slug = 'web-development' 
  AND a.published = true
ORDER BY a.published_at DESC;
```

#### Search articles

```sql
SELECT a.*
FROM articles a
WHERE a.published = true
  AND (
    a.title ILIKE '%search term%' 
    OR a.excerpt ILIKE '%search term%'
  )
ORDER BY a.published_at DESC;
```

#### Get article by slug

```sql
SELECT 
  a.*,
  c.name as category_name,
  c.slug as category_slug
FROM articles a
LEFT JOIN categories c ON a.category_id = c.id
WHERE a.slug = 'article-slug' 
  AND a.published = true;
```

## Migrations

All database migrations are stored in `supabase/migrations/` directory.

### Migration Files

1. `20240101000000_initial_schema.sql` - Initial database schema
   - Creates tables, types, functions
   - Sets up RLS policies
   - Inserts initial categories and articles

### Running Migrations

Migrations are automatically applied when using the Supabase CLI or dashboard.

## Backup & Recovery

### Automatic Backups

Supabase automatically backs up your database:
- Daily backups retained for 7 days (Free tier)
- Point-in-time recovery available (Pro tier)

### Manual Backup

To create a manual backup:

1. Go to Supabase Dashboard
2. Navigate to Database → Backups
3. Click "Create backup"

### Restore from Backup

1. Go to Supabase Dashboard
2. Navigate to Database → Backups
3. Select backup and click "Restore"

## Performance Considerations

### Indexes

All frequently queried columns have indexes:
- `articles.slug` - For article lookup by URL
- `articles.category_id` - For category filtering
- `articles.published` - For published article queries
- `articles.published_at` - For sorting by date
- `categories.slug` - For category lookup by URL

### Query Optimization

- Use `LIMIT` and `OFFSET` for pagination
- Use `SELECT` with specific columns instead of `SELECT *`
- Use indexes for WHERE clauses
- Use JOINs efficiently

### Caching

Consider implementing caching for:
- Published articles list
- Category list
- Individual articles

## Security Best Practices

1. **Never expose database credentials** - Use environment variables
2. **Use RLS policies** - Enforce access control at database level
3. **Validate input** - Always validate and sanitize user input
4. **Use prepared statements** - Prevent SQL injection
5. **Limit API access** - Use Supabase's built-in rate limiting
6. **Monitor logs** - Check for suspicious activity

## Maintenance

### Regular Tasks

1. **Monitor database size** - Check storage usage
2. **Review slow queries** - Optimize as needed
3. **Update statistics** - Run ANALYZE periodically
4. **Check indexes** - Ensure indexes are being used
5. **Review RLS policies** - Ensure security is maintained

### Scaling Considerations

As your blog grows, consider:
- Adding full-text search indexes
- Implementing database connection pooling
- Using read replicas for heavy read workloads
- Archiving old articles
- Implementing caching layer (Redis)

## Support

For database-related issues:
- Check Supabase documentation: https://supabase.com/docs
- Review PostgreSQL documentation: https://www.postgresql.org/docs/
- Contact Supabase support: https://supabase.com/support

---

**Last Updated:** 2025-01-27
