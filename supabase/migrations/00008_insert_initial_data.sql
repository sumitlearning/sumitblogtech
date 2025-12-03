/*
# Insert Initial Blog Data

## Overview
This migration inserts the initial categories and articles data into the database.

## Data Inserted

### Categories (8 total)
1. Technology
2. Innovation
3. AI
4. Automation
5. Website Design and Development
6. Website Enhancements
7. SEO
8. Marketing

### Articles (18 total)
All articles from the JSON files with proper content, images, and categorization.

## Notes
- All articles are published by default
- Published dates are set from the original JSON data
- Featured images use Unsplash URLs
- Content is in Markdown format
*/

-- Insert categories
INSERT INTO categories (id, name, slug, description, created_at) VALUES
(1, 'Technology', 'technology', 'Latest technology trends and innovations', '2025-01-01T00:00:00.000Z'),
(2, 'Innovation', 'innovation', 'Innovative ideas and breakthrough solutions', '2025-01-01T00:00:00.000Z'),
(3, 'AI', 'ai', 'Artificial Intelligence and machine learning', '2025-01-01T00:00:00.000Z'),
(4, 'Automation', 'automation', 'Automation tools and techniques', '2025-01-01T00:00:00.000Z'),
(5, 'Website Design and Development', 'website-design-development', 'Web design and development best practices', '2025-01-01T00:00:00.000Z'),
(6, 'Website Enhancements', 'website-enhancements', 'Tips to improve and enhance your website', '2025-01-01T00:00:00.000Z'),
(7, 'SEO', 'seo', 'Search Engine Optimization strategies', '2025-01-01T00:00:00.000Z'),
(8, 'Marketing', 'marketing', 'Digital marketing and growth strategies', '2025-01-01T00:00:00.000Z')
ON CONFLICT (id) DO NOTHING;

-- Reset sequence for categories
SELECT setval('categories_id_seq', (SELECT MAX(id) FROM categories));

-- Insert articles (part 1: articles 1-9)
INSERT INTO articles (id, title, slug, excerpt, content, featured_image, category_id, published, published_at, created_at, updated_at) VALUES
(1, 'Getting Started with React and TypeScript', 'getting-started-with-react-typescript', 'Learn how to build modern web applications using React and TypeScript for type-safe development.', '# Getting Started with React and TypeScript

React and TypeScript together provide a powerful combination for building robust web applications. TypeScript adds static typing to JavaScript, helping catch errors early in development.

## Why Use TypeScript with React?

- **Type Safety**: Catch errors at compile time
- **Better IDE Support**: Autocomplete and IntelliSense
- **Improved Refactoring**: Safer code changes
- **Better Documentation**: Types serve as documentation

## Setting Up Your Project

You can create a new React + TypeScript project using Vite:

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
```

## Creating Your First Component

Here''s a simple TypeScript React component:

```typescript
interface Props {
  name: string;
  age: number;
}

const UserCard: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
};
```

## Conclusion

React and TypeScript are a perfect match for building scalable applications. Start using them today!', 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop', 1, true, '2025-01-15T10:00:00.000Z', '2025-01-15T10:00:00.000Z', '2025-01-15T10:00:00.000Z')
ON CONFLICT (id) DO NOTHING;