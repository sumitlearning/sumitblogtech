# Deployment & Hosting Guide

This guide will walk you through deploying your Tech Blog application to a hosting platform and connecting a custom domain.

## Prerequisites

- A Supabase account with your project set up
- Your Supabase URL and Anon Key (from `.env` file)
- A GitHub account (for deployment)
- A custom domain (optional, for custom domain setup)

## Step 1: Prepare Your Repository

### 1.1 Initialize Git Repository (if not already done)

```bash
git init
git add .
git commit -m "Initial commit: Tech Blog with Supabase"
```

### 1.2 Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it something like `tech-blog` or `my-blog`
3. Don't initialize with README (we already have one)
4. Copy the repository URL

### 1.3 Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel (Recommended)

Vercel is the recommended platform for deploying React + Vite applications.

### 2.1 Sign Up for Vercel

1. Go to [Vercel](https://vercel.com)
2. Sign up with your GitHub account
3. Authorize Vercel to access your repositories

### 2.2 Import Your Project

1. Click "Add New..." → "Project"
2. Select your GitHub repository
3. Vercel will automatically detect it's a Vite project

### 2.3 Configure Environment Variables

Before deploying, add your environment variables:

1. In the "Environment Variables" section, add:
   - `VITE_SUPABASE_URL` = Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` = Your Supabase anon key
   - `VITE_APP_ID` = Your app ID (from `.env`)
   - `VITE_API_ENV` = `production`

2. Click "Deploy"

### 2.4 Wait for Deployment

- Vercel will build and deploy your application
- This usually takes 2-5 minutes
- You'll get a URL like `https://your-project.vercel.app`

## Step 3: Alternative - Deploy to Netlify

If you prefer Netlify over Vercel:

### 3.1 Sign Up for Netlify

1. Go to [Netlify](https://netlify.com)
2. Sign up with your GitHub account

### 3.2 Create New Site

1. Click "Add new site" → "Import an existing project"
2. Choose GitHub and select your repository
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### 3.3 Add Environment Variables

1. Go to Site settings → Environment variables
2. Add the same variables as in Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_APP_ID`
   - `VITE_API_ENV`

3. Click "Deploy site"

## Step 4: Connect Custom Domain

### 4.1 For Vercel

1. Go to your project dashboard
2. Click "Settings" → "Domains"
3. Click "Add Domain"
4. Enter your domain name (e.g., `myblog.com`)
5. Follow the DNS configuration instructions:

#### Option A: Using Vercel Nameservers (Recommended)
- Update your domain's nameservers to Vercel's nameservers
- This gives Vercel full control over DNS

#### Option B: Using Custom DNS
Add these DNS records to your domain provider:

**For root domain (myblog.com):**
```
Type: A
Name: @
Value: 76.76.21.21
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

6. Wait for DNS propagation (can take up to 48 hours, usually 1-2 hours)

### 4.2 For Netlify

1. Go to your site dashboard
2. Click "Domain settings"
3. Click "Add custom domain"
4. Enter your domain name
5. Follow the DNS configuration instructions:

**For root domain:**
```
Type: A
Name: @
Value: 75.2.60.5
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: YOUR_SITE_NAME.netlify.app
```

6. Enable HTTPS (automatic with Let's Encrypt)

## Step 5: Configure Supabase for Production

### 5.1 Update Supabase URL Whitelist

1. Go to your Supabase project dashboard
2. Navigate to Authentication → URL Configuration
3. Add your production URLs to the "Site URL" and "Redirect URLs":
   - `https://your-domain.com`
   - `https://www.your-domain.com`
   - `https://your-project.vercel.app` (or Netlify URL)

### 5.2 Update CORS Settings (if needed)

1. Go to Settings → API
2. Add your production domain to allowed origins

## Step 6: Create Admin User

You need to create an admin user to access the admin panel:

### 6.1 Using Supabase Dashboard

1. Go to your Supabase project
2. Navigate to Authentication → Users
3. Click "Add user"
4. Enter email and password
5. Click "Create user"

### 6.2 Set Admin Role

1. Go to Table Editor → `profiles`
2. Find the user you just created (by user ID)
3. If no profile exists, insert a new row:
   - `id`: The user's UUID from auth.users
   - `email`: User's email
   - `username`: Choose a username
   - `role`: Select `admin`
4. Click "Save"

## Step 7: Test Your Deployment

### 7.1 Test Public Pages

1. Visit your deployed URL
2. Check that articles load correctly
3. Test category filtering
4. Test article detail pages
5. Test search functionality

### 7.2 Test Admin Panel

1. Go to `/admin/login`
2. Log in with your admin credentials
3. Test creating a new article
4. Test editing an existing article
5. Test category management
6. Test deleting articles

## Step 8: Set Up Continuous Deployment

Both Vercel and Netlify automatically set up continuous deployment:

- Every push to your `main` branch triggers a new deployment
- Pull requests get preview deployments
- You can configure deployment branches in settings

### 8.1 Deployment Workflow

```bash
# Make changes locally
git add .
git commit -m "Update article content"
git push origin main

# Vercel/Netlify automatically deploys
# Check deployment status in dashboard
```

## Common Issues & Solutions

### Issue 1: Environment Variables Not Working

**Solution:**
- Make sure all environment variables start with `VITE_`
- Redeploy after adding environment variables
- Check that variables are set in the correct environment (Production)

### Issue 2: 404 on Page Refresh

**Solution:**
For Vercel, create `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

For Netlify, create `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Issue 3: Database Connection Errors

**Solution:**
- Verify Supabase URL and Anon Key are correct
- Check Supabase project is not paused
- Verify RLS policies allow public read access

### Issue 4: Admin Login Not Working

**Solution:**
- Verify admin user exists in Supabase Auth
- Check profile has `role = 'admin'`
- Verify Supabase Auth is configured correctly
- Check browser console for errors

## Performance Optimization

### Enable Caching

Add these headers in your hosting platform:

**Vercel (`vercel.json`):**
```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

**Netlify (`netlify.toml`):**
```toml
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### Enable Compression

Both Vercel and Netlify automatically enable Gzip and Brotli compression.

## Monitoring & Analytics

### Vercel Analytics

1. Go to your project dashboard
2. Click "Analytics" tab
3. Enable Vercel Analytics (free tier available)

### Netlify Analytics

1. Go to your site dashboard
2. Click "Analytics" tab
3. Enable Netlify Analytics (paid feature)

### Google Analytics (Free Alternative)

Add Google Analytics to your `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## Security Checklist

- [ ] Environment variables are set correctly
- [ ] Supabase RLS policies are configured
- [ ] Admin user has strong password
- [ ] HTTPS is enabled (automatic with Vercel/Netlify)
- [ ] Supabase URL whitelist includes production domain
- [ ] API keys are not exposed in client code

## Backup & Maintenance

### Database Backups

Supabase automatically backs up your database:
- Point-in-time recovery available
- Manual backups can be created in Supabase dashboard

### Update Dependencies

Regularly update dependencies:

```bash
npm update
npm audit fix
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

## Support & Resources

- **Vercel Documentation**: https://vercel.com/docs
- **Netlify Documentation**: https://docs.netlify.com
- **Supabase Documentation**: https://supabase.com/docs
- **Vite Documentation**: https://vitejs.dev/guide

## Next Steps

1. Set up custom error pages
2. Add SEO meta tags
3. Implement sitemap generation
4. Set up email notifications for new articles
5. Add social media sharing buttons
6. Implement comment system (optional)

---

**Congratulations!** Your Tech Blog is now live and accessible to the world! 🎉
