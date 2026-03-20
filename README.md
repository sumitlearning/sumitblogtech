# Welcome to Your Miaoda Project
Miaoda Application Link URL
    URL:https://medo.dev/projects/app-7udf5hcfjxmp

# Tech Blog - Modern Blog Platform

A modern, full-featured blog platform built with React, TypeScript, and Supabase. Features a beautiful UI, admin panel, and permanent database storage.

## ✨ Features

- 📝 **Article Management** - Create, edit, and publish articles with Markdown support
- 🗂️ **Category System** - Organize articles into categories
- 🔍 **Search Functionality** - Search articles by title and content
- 👤 **Admin Panel** - Secure admin interface for content management
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 🌙 **Dark Mode** - Light, dark, and system theme options with persistent preference
- 💾 **Database Storage** - Permanent storage with Supabase PostgreSQL
- 🔐 **Authentication** - Secure admin authentication with Supabase Auth
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile

## 🚀 Quick Start

### Prerequisites

- Node.js ≥ 20
- npm ≥ 10
- Supabase account

### Installation

1. **Clone or download the repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   VITE_APP_ID=your-app-id
   VITE_API_ENV=development
   ```
   
   See [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) for detailed instructions.

4. **Start the development server**
   ```bash
   npm run dev -- --host 127.0.0.1
   ```
   
   Or if that fails:
   ```bash
   npx vite --host 127.0.0.1
   ```

5. **Access the application**
   - Public site: http://127.0.0.1:5173
   - Admin panel: http://127.0.0.1:5173/admin/login

## 📦 Database Setup

This application uses Supabase for permanent data storage.

### Initial Setup

The database is already configured with:
- ✅ 8 pre-populated categories
- ✅ 18 sample articles
- ✅ Complete schema with RLS policies

### Creating an Admin User

To access the admin panel, you need to create an admin user:

1. Go to your Supabase project dashboard
2. Navigate to Authentication → Users
3. Click "Add user" and create a new user
4. Go to Table Editor → `profiles`
5. Insert a new row with:
   - `id`: The user's UUID from auth.users
   - `email`: User's email
   - `username`: Choose a username
   - `role`: Select `admin`

See [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) for complete database documentation.

## 🏗️ Project Structure

```
├── README.md                  # This file
├── DEPLOYMENT.md              # Deployment and hosting guide
├── DATABASE_SCHEMA.md         # Database schema documentation
├── ENVIRONMENT_SETUP.md       # Environment variables guide
├── TODO.md                    # Development progress tracker
├── public/                    # Static assets
│   ├── favicon.png
│   └── images/
├── src/
│   ├── components/            # React components
│   │   ├── auth/             # Authentication components
│   │   ├── common/           # Shared components
│   │   └── ui/               # shadcn/ui components
│   ├── db/                   # Database configuration
│   │   ├── api.ts            # API functions
│   │   └── supabase.ts       # Supabase client
│   ├── pages/                # Page components
│   │   ├── admin/            # Admin panel pages
│   │   ├── Article.tsx       # Article detail page
│   │   ├── Category.tsx      # Category page
│   │   └── Home.tsx          # Home page
│   ├── types/                # TypeScript types
│   │   ├── database.ts       # Database types
│   │   └── types.ts          # Application types
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── routes.tsx            # Route configuration
├── supabase/
│   └── migrations/           # Database migrations
└── package.json
```

## 🛠️ Tech Stack

- **Frontend Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **UI Components:** shadcn/ui
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Routing:** React Router
- **Form Handling:** React Hook Form
- **Markdown:** React Markdown

## 📝 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Preview production build
npm run preview
```

### Code Quality

The project uses:
- TypeScript for type safety
- ESLint for code linting
- Biome for code formatting
- Tailwind CSS for styling

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Import project in Netlify
3. Add environment variables
4. Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions and domain setup.

## 🔐 Security

- Row Level Security (RLS) enabled on all tables
- Admin-only access to content management
- Secure authentication with Supabase Auth
- Environment variables for sensitive data
- HTTPS enforced in production

## 📚 Documentation

- [Deployment Guide](./DEPLOYMENT.md) - How to deploy and set up custom domain
- [Database Schema](./DATABASE_SCHEMA.md) - Complete database documentation
- [Environment Setup](./ENVIRONMENT_SETUP.md) - Environment variables guide
- [Dark Mode Guide](./DARK_MODE_GUIDE.md) - Dark mode implementation and customization
- [Development Progress](./TODO.md) - Current development status

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## 📄 License

This project is private and proprietary.

## 🆘 Support

For issues or questions:
1. Check the documentation files
2. Review Supabase logs
3. Check browser console for errors
4. Review [Supabase documentation](https://supabase.com/docs)

## 🎯 Roadmap

- [x] Database migration from JSON to Supabase
- [x] Admin authentication with Supabase Auth
- [x] Complete CRUD operations
- [x] Dark mode with light/dark/system themes
- [ ] Image upload functionality
- [ ] Comment system
- [ ] Social media sharing
- [ ] SEO optimization
- [ ] Analytics integration

---

**Built with ❤️ using React, TypeScript, and Supabase**
