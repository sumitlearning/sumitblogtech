# Sumit TechBlog - Project Overview

## 📋 Project Description

A modern, full-featured blog platform built with React, TypeScript, and Supabase. Features a beautiful UI with dark mode, comprehensive admin panel, and permanent database storage.

## ✨ Key Features

### Public Features
- 📝 Article browsing with pagination
- 🗂️ Category filtering and navigation
- 🔍 Search functionality
- 📱 Fully responsive design (desktop, tablet, mobile)
- 🌙 Dark mode (light/dark/system themes)
- 🎨 Modern, professional UI with smooth animations

### Admin Features
- 🔐 Secure authentication with Supabase Auth
- ✍️ Article management (Create, Read, Update, Delete)
- 📁 Category management
- 📝 Markdown editor with preview
- 💾 Draft/Publish workflow
- 👤 Role-based access control

### Technical Features
- 💾 Permanent storage with Supabase PostgreSQL
- 🔒 Row Level Security (RLS) policies
- 🚀 Fast performance with Vite
- 📦 Modern component architecture
- 🎯 Type-safe with TypeScript
- ♿ Accessible (WCAG compliant)

## 🛠️ Tech Stack

- **Frontend:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Routing:** React Router
- **Markdown:** React Markdown
- **Form Handling:** React Hook Form

## 📁 Project Structure

```
app-7udf5hcfjxmp/
├── src/
│   ├── components/
│   │   ├── auth/              # Authentication components
│   │   ├── blog/              # Blog-specific components
│   │   ├── common/            # Shared components (Header, Footer, Theme)
│   │   └── ui/                # shadcn/ui components
│   ├── db/
│   │   ├── api.ts             # Database API functions
│   │   └── supabase.ts        # Supabase client
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utility functions
│   ├── pages/
│   │   ├── admin/             # Admin panel pages
│   │   ├── About.tsx          # About page
│   │   ├── Article.tsx        # Article detail page
│   │   ├── Category.tsx       # Category page
│   │   ├── Contact.tsx        # Contact page
│   │   └── Home.tsx           # Home page
│   ├── types/                 # TypeScript type definitions
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # Application entry point
│   ├── routes.tsx             # Route configuration
│   └── index.css              # Global styles & theme
├── supabase/
│   └── migrations/            # Database migration files
├── public/                    # Static assets
├── docs/
│   └── prd.md                # Project requirements
├── README.md                  # Main documentation
├── DEPLOYMENT.md              # Deployment guide
├── DATABASE_SCHEMA.md         # Database documentation
├── ENVIRONMENT_SETUP.md       # Environment setup
├── DARK_MODE_GUIDE.md         # Dark mode guide
└── TODO.md                    # Project status
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create `.env` file:
```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_APP_ID=your-app-id
VITE_API_ENV=development
```

### 3. Start Development Server
```bash
npm run dev -- --host 127.0.0.1
```

### 4. Access Application
- Public: http://127.0.0.1:5173
- Admin: http://127.0.0.1:5173/admin/login

## 📖 Documentation

| Document | Description |
|----------|-------------|
| [README.md](./README.md) | Main documentation and quick start |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Deploy to Vercel/Netlify |
| [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) | Database structure and schema |
| [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) | Environment variables guide |
| [DARK_MODE_GUIDE.md](./DARK_MODE_GUIDE.md) | Dark mode customization |
| [TODO.md](./TODO.md) | Project status and roadmap |

## 🗄️ Database

### Tables
- **profiles** - User accounts and roles
- **categories** - Article categories (8 pre-populated)
- **articles** - Blog articles (18 sample articles)

### Pre-populated Data
- ✅ 8 categories (Technology, AI, Automation, etc.)
- ✅ 18 sample articles with full content
- ✅ Complete with relationships and metadata

### Security
- ✅ Row Level Security (RLS) enabled
- ✅ Admin-only write access
- ✅ Public read access for published content

## 🎨 Design System

### Color Scheme
- **Primary:** Deep Blue (#2C3E50)
- **Secondary:** Orange (#E67E22)
- **Background:** White (light) / Dark Blue (dark)
- **Text:** Dark Blue (light) / Light Gray (dark)

### Theme Support
- ☀️ Light Mode - Bright, clean interface
- 🌙 Dark Mode - Easy on eyes in low light
- 🖥️ System Mode - Matches device preference

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔐 Authentication

### Admin Access
1. Create user in Supabase Dashboard
2. Add profile with role='admin'
3. Login at /admin/login

### Security Features
- Secure session management
- Role-based access control
- Protected admin routes
- Automatic session refresh

## 📊 Project Status

| Feature | Status |
|---------|--------|
| Database Setup | ✅ Complete |
| Authentication | ✅ Complete |
| Article Management | ✅ Complete |
| Category Management | ✅ Complete |
| Dark Mode | ✅ Complete |
| Responsive Design | ✅ Complete |
| Admin Panel | ✅ Complete |
| Documentation | ✅ Complete |

## 🎯 Roadmap

### Completed ✅
- [x] Database migration to Supabase
- [x] Admin authentication
- [x] CRUD operations
- [x] Dark mode
- [x] Responsive design
- [x] Complete documentation

### Planned 📋
- [ ] Image upload functionality
- [ ] Comment system
- [ ] Social media sharing
- [ ] SEO optimization
- [ ] Analytics integration
- [ ] Newsletter subscription

## 🚀 Deployment

### Recommended: Vercel
1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy

### Alternative: Netlify
1. Push to GitHub
2. Import in Netlify
3. Configure build settings
4. Add environment variables
5. Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 🧪 Testing

### Run Linter
```bash
npm run lint
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📝 Scripts

```json
{
  "dev": "vite",
  "build": "vite build",
  "lint": "tsgo && biome lint && tailwindcss check",
  "preview": "vite preview"
}
```

## 🤝 Contributing

This is a personal project. Suggestions and feedback are welcome!

## 📄 License

Private and proprietary.

## 🆘 Support

For issues:
1. Check documentation files
2. Review Supabase logs
3. Check browser console
4. Review [Supabase docs](https://supabase.com/docs)

## 📞 Contact

For questions about the project, refer to the documentation or check the Contact page in the application.

---

**Built with ❤️ using React, TypeScript, and Supabase**

**Status:** Production Ready 🚀
