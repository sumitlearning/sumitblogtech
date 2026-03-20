# Quick Reference Card

## 🚀 Getting Started

```bash
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Check for errors
```

## 🔑 Admin Access

**Login URL**: `/login`

**Default Credentials**:
- Username: `admin`
- Password: `admin123`

**Admin Panel**: `/admin`

## 📁 Data Files

| File | Location | Purpose |
|------|----------|---------|
| Articles | `src/data/articles.json` | All blog posts |
| Categories | `src/data/categories.json` | Article categories |
| Admin Credentials | `.env` | Admin login (secure) |

## 🎨 Sample Data

### Articles (18 total)
1. Getting Started with React and TypeScript
2. The Future of Artificial Intelligence in 2025
3. Automation Tools Every Developer Should Know
4. Modern Website Design Principles
5. SEO Best Practices for 2025
6. Digital Marketing Strategies That Work
7. Building Progressive Web Apps
8. Cloud Computing Trends in 2025
9. Cybersecurity Best Practices for Developers
10. Microservices Architecture Explained
11. GraphQL vs REST: Choosing the Right API
12. Mobile App Development: Native vs Cross-Platform
13. Web Performance Optimization Techniques
14. DevOps Culture and Practices
15. Blockchain Technology Beyond Cryptocurrency
16. Machine Learning for Web Developers
17. Accessibility in Web Development
18. Content Strategy for Tech Blogs

**Pagination**: 3 pages (6 articles per page)

### Categories (8 total)
- Technology
- Innovation
- AI
- Automation
- Website Design and Development
- Website Enhancements
- SEO
- Marketing

## ⚠️ Important Limitations

| Feature | Status | Notes |
|---------|--------|-------|
| Data Persistence | ❌ No | Changes lost on refresh |
| File Upload | ❌ No | URL input only |
| Multi-user | ❌ No | Single admin only |
| Real-time Updates | ❌ No | Manual refresh required |

## 🖼️ Image Sources

**Recommended free image sites**:
- [Unsplash](https://unsplash.com/)
- [Pexels](https://www.pexels.com/)
- [Pixabay](https://pixabay.com/)

## 📝 Adding Content

### Add Article
1. Edit `src/data/articles.json`
2. Add new object to array
3. Use unique `id` and `slug`
4. Set `published: true`
5. Provide image URL

### Add Category
1. Edit `src/data/categories.json`
2. Add new object to array
3. Use unique `id` and `slug`

## 🔐 Change Admin Password

Edit `.env` file (root directory):
```bash
VITE_ADMIN_USERNAME=your_new_username
VITE_ADMIN_PASSWORD=your_secure_password
VITE_ADMIN_EMAIL=your_email@example.com
VITE_ADMIN_NAME=Your Name
```

**Important**: Restart server after changing credentials.

**Security**: See `SECURITY_GUIDE.md` for production security recommendations.

## 🌐 Deployment

### Build
```bash
npm run build
```

### Deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag `dist/` folder
- **GitHub Pages**: Push to `gh-pages`
- **Cloudflare Pages**: Connect repo

## 📚 Documentation

| File | Description |
|------|-------------|
| `CONVERSION_COMPLETE.md` | Main overview |
| `JSON_BACKEND_SETUP.md` | Detailed setup guide |
| `MIGRATION_SUMMARY.md` | Technical details |
| `SECURITY_GUIDE.md` | Security best practices |
| `QUICK_REFERENCE.md` | This file |

## 🐛 Troubleshooting

### Changes not saving?
- **Expected behavior** - Data is in-memory only
- Refresh page to reset to initial data

### Can't login?
- Check `.env` file in root directory
- Default: `admin` / `admin123`
- Restart server after changing credentials

### Images not showing?
- Verify URL is valid
- Check browser console
- Use HTTPS URLs

## 🔄 Rollback to Supabase

1. Restore `src/db/api.ts.backup` → `src/db/api.ts`
2. Restore auth components from git
3. Set up Supabase project
4. Run migrations

See **MIGRATION_SUMMARY.md** for details.

## 💡 Making Data Persistent

**Need persistent data?** Add a backend server:

### Option 1: Node.js + Express
```javascript
const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());

app.post('/api/articles', (req, res) => {
  const articles = JSON.parse(fs.readFileSync('./data/articles.json'));
  articles.push(req.body);
  fs.writeFileSync('./data/articles.json', JSON.stringify(articles, null, 2));
  res.json({ success: true });
});

app.listen(3000);
```

### Option 2: Use Supabase
- Full database features
- Real-time updates
- File upload
- Multi-user support

## 📊 Project Stats

- **Files**: 91 TypeScript/React files
- **Components**: 20+ UI components
- **Pages**: 8 routes
- **Build Size**: ~500KB (gzipped)
- **Dependencies**: React, TypeScript, Tailwind CSS, shadcn/ui

## 🎯 Key Features

- ✅ Article CRUD operations
- ✅ Category management
- ✅ Admin authentication
- ✅ Search and filtering
- ✅ Pagination (6 per page)
- ✅ Markdown support
- ✅ Responsive design
- ✅ Dark mode support

## 🔗 Useful Links

- [React Docs](https://react.dev/)
- [TypeScript Docs](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Vite](https://vitejs.dev/)

---

**Need more help?** Check the full documentation files!
