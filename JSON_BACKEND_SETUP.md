# JSON Backend Setup Guide

## Overview

This blog application now uses a **JSON file-based backend** instead of Supabase database. All data is stored in JSON files located in the `src/data/` directory.

## Architecture

### Data Storage

All data is stored in JSON files:

1. **`src/data/articles.json`** - Contains all blog articles
2. **`src/data/categories.json`** - Contains all categories
3. **`.env`** - Contains admin credentials (secure, not in Git)

### API Layer

The API layer (`src/db/jsonApi.ts`) provides the same interface as the previous Supabase implementation, but reads/writes to JSON files instead of a database.

## Features

### ✅ Fully Functional
- Article CRUD operations (Create, Read, Update, Delete)
- Category management
- Admin authentication
- Search and filtering
- Pagination
- Image URLs (no file upload)

### ⚠️ Limitations
- **No file upload**: Images must be provided as URLs
- **In-memory storage**: Changes are lost on page refresh (data resets to initial JSON files)
- **No persistence**: All edits are temporary and stored in browser memory only
- **Single admin**: Only one admin account (defined in `admin.json`)

## Admin Access

### Default Credentials
- **Username**: `admin`
- **Password**: `admin123`

### Changing Admin Credentials

Edit `.env` file in the root directory:

```bash
VITE_ADMIN_USERNAME=your_new_username
VITE_ADMIN_PASSWORD=your_secure_password
VITE_ADMIN_EMAIL=your_email@example.com
VITE_ADMIN_NAME=Your Name
```

**Important**: After changing credentials, restart the development server.

### Security Note

Admin credentials are stored in the `.env` file which is:
- ✅ Excluded from Git (won't be committed)
- ✅ Not visible in source code repository
- ⚠️ Still bundled into frontend JavaScript code
- ⚠️ Visible to users who inspect browser code

**For production use**, implement backend authentication. See `SECURITY_GUIDE.md` for detailed security recommendations.

## Data Structure

### Articles (`articles.json`)

```json
{
  "id": "unique-id",
  "title": "Article Title",
  "slug": "article-slug",
  "excerpt": "Short description",
  "content": "Full article content in Markdown",
  "featured_image": "https://example.com/image.jpg",
  "category_id": "category-id",
  "author_id": null,
  "published": true,
  "published_at": "2025-01-15T10:00:00.000Z",
  "created_at": "2025-01-15T10:00:00.000Z",
  "updated_at": "2025-01-15T10:00:00.000Z"
}
```

### Categories (`categories.json`)

```json
{
  "id": "unique-id",
  "name": "Category Name",
  "slug": "category-slug",
  "description": "Category description",
  "created_at": "2025-01-01T00:00:00.000Z"
}
```

## Adding Initial Data

### Adding Articles

Edit `src/data/articles.json` and add new article objects to the array. Make sure to:
- Use unique IDs
- Use unique slugs
- Set `published: true` for published articles
- Use valid ISO 8601 date strings
- Provide image URLs (not file paths)

### Adding Categories

Edit `src/data/categories.json` and add new category objects. Ensure:
- Unique IDs
- Unique slugs
- Valid timestamps

## Image Handling

### Previous (Supabase)
- File upload to Supabase Storage
- Automatic image compression
- Stored in cloud storage

### Current (JSON)
- **URL input only**
- No file upload
- Images must be hosted externally (e.g., Unsplash, Imgur, your own CDN)

### Recommended Image Sources
- [Unsplash](https://unsplash.com/) - Free high-quality images
- [Pexels](https://www.pexels.com/) - Free stock photos
- [Pixabay](https://pixabay.com/) - Free images and videos

## Development

### Running the Application

```bash
npm install
npm run dev
```

### Building for Production

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## Deployment

### Static Hosting

Since this is now a pure frontend application with no backend dependencies, you can deploy it to any static hosting service:

- **Vercel** - Automatic deployments from Git
- **Netlify** - Continuous deployment
- **GitHub Pages** - Free hosting for public repos
- **Cloudflare Pages** - Fast global CDN

### Deployment Steps

1. Build the application: `npm run build`
2. Deploy the `dist/` folder to your hosting service
3. Configure your hosting to serve `index.html` for all routes (SPA mode)

## Migrating Back to Supabase

If you want to migrate back to Supabase:

1. Restore `src/db/api.ts.backup` to `src/db/api.ts`
2. Restore the original `AuthProvider.tsx`
3. Restore the original `App.tsx` with Supabase client
4. Restore the original `Login.tsx`
5. Re-enable Supabase initialization
6. Import data from JSON files to Supabase tables

## Making Data Persistent

To make data changes persistent, you would need to:

1. **Add a backend server** (Node.js, Python, etc.)
2. **Implement file write operations** on the server
3. **Create API endpoints** for CRUD operations
4. **Update the frontend** to call these endpoints

### Example Backend (Node.js + Express)

```javascript
const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

// Save articles
app.post('/api/articles', (req, res) => {
  const articles = JSON.parse(fs.readFileSync('./data/articles.json'));
  articles.push(req.body);
  fs.writeFileSync('./data/articles.json', JSON.stringify(articles, null, 2));
  res.json({ success: true });
});

app.listen(3000);
```

## Troubleshooting

### Changes Not Persisting
- This is expected behavior. The JSON backend stores data in memory only.
- Refresh the page to reset to initial data.

### Admin Login Not Working
- Check `src/data/admin.json` for correct credentials
- Default is `admin` / `admin123`

### Images Not Displaying
- Ensure image URLs are valid and accessible
- Check browser console for CORS errors
- Use HTTPS URLs for images

## Support

For issues or questions, please refer to the main README.md or create an issue in the repository.
