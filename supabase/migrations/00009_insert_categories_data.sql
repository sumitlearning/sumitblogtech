/*
# Insert Categories Data

## Overview
Inserts 8 blog categories into the database.

## Categories
1. Technology
2. Innovation
3. AI
4. Automation
5. Website Design and Development
6. Website Enhancements
7. SEO
8. Marketing
*/

-- Insert categories
INSERT INTO categories (name, slug, description, created_at) VALUES
('Technology', 'technology', 'Latest technology trends and innovations', '2025-01-01T00:00:00.000Z'),
('Innovation', 'innovation', 'Innovative ideas and breakthrough solutions', '2025-01-01T00:00:00.000Z'),
('AI', 'ai', 'Artificial Intelligence and machine learning', '2025-01-01T00:00:00.000Z'),
('Automation', 'automation', 'Automation tools and techniques', '2025-01-01T00:00:00.000Z'),
('Website Design and Development', 'website-design-development', 'Web design and development best practices', '2025-01-01T00:00:00.000Z'),
('Website Enhancements', 'website-enhancements', 'Tips to improve and enhance your website', '2025-01-01T00:00:00.000Z'),
('SEO', 'seo', 'Search Engine Optimization strategies', '2025-01-01T00:00:00.000Z'),
('Marketing', 'marketing', 'Digital marketing and growth strategies', '2025-01-01T00:00:00.000Z')
ON CONFLICT (slug) DO NOTHING;