# Environment Variables Setup Guide

This guide explains how to set up environment variables for the Tech Blog application in different environments.

## Overview

The application uses environment variables to configure:
- Supabase database connection
- API endpoints
- Application settings

## Required Environment Variables

### VITE_SUPABASE_URL

**Description:** Your Supabase project URL

**Format:** `https://[PROJECT_ID].supabase.co`

**How to get it:**
1. Go to your Supabase project dashboard
2. Click on "Settings" (gear icon)
3. Navigate to "API" section
4. Copy the "Project URL"

**Example:**
```
VITE_SUPABASE_URL=https://fwillllknbhjoplipmsx.supabase.co
```

### VITE_SUPABASE_ANON_KEY

**Description:** Your Supabase anonymous (public) API key

**Format:** Long alphanumeric string starting with `eyJ...`

**How to get it:**
1. Go to your Supabase project dashboard
2. Click on "Settings" (gear icon)
3. Navigate to "API" section
4. Copy the "anon public" key

**Example:**
```
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Security Note:** This key is safe to expose in client-side code as it's protected by Row Level Security (RLS) policies.

### VITE_APP_ID

**Description:** Unique identifier for your application

**Format:** Alphanumeric string

**How to get it:**
- This is generated when you create the application
- Check your `.env` file for the existing value

**Example:**
```
VITE_APP_ID=7udf5hcfjxmp
```

### VITE_API_ENV

**Description:** API environment setting

**Format:** `development` or `production`

**Values:**
- `development` - For local development
- `production` - For production deployment

**Example:**
```
VITE_API_ENV=production
```

## Environment Files

### Local Development (.env)

Create a `.env` file in the root directory:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# Application Configuration
VITE_APP_ID=your-app-id
VITE_API_ENV=development
```

**Important:**
- Never commit `.env` to version control
- `.env` is already in `.gitignore`
- Each developer needs their own `.env` file

### Production (.env.production)

For production builds, create `.env.production`:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# Application Configuration
VITE_APP_ID=your-app-id
VITE_API_ENV=production
```

## Setting Up Environment Variables

### Local Development

1. **Copy the example file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` with your values:**
   ```bash
   nano .env
   # or
   code .env
   ```

3. **Verify the setup:**
   ```bash
   cat .env
   ```

4. **Restart the development server:**
   ```bash
   npm run dev
   ```

### Vercel Deployment

1. **Via Vercel Dashboard:**
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add each variable:
     - Name: `VITE_SUPABASE_URL`
     - Value: Your Supabase URL
     - Environment: Production, Preview, Development
   - Repeat for all variables

2. **Via Vercel CLI:**
   ```bash
   vercel env add VITE_SUPABASE_URL
   # Enter value when prompted
   # Select environments: Production, Preview, Development
   
   vercel env add VITE_SUPABASE_ANON_KEY
   vercel env add VITE_APP_ID
   vercel env add VITE_API_ENV
   ```

3. **Redeploy after adding variables:**
   ```bash
   vercel --prod
   ```

### Netlify Deployment

1. **Via Netlify Dashboard:**
   - Go to Site settings
   - Navigate to "Environment variables"
   - Click "Add a variable"
   - Add each variable with its value
   - Click "Save"

2. **Via Netlify CLI:**
   ```bash
   netlify env:set VITE_SUPABASE_URL "your-value"
   netlify env:set VITE_SUPABASE_ANON_KEY "your-value"
   netlify env:set VITE_APP_ID "your-value"
   netlify env:set VITE_API_ENV "production"
   ```

3. **Trigger redeploy:**
   ```bash
   netlify deploy --prod
   ```

### GitHub Actions (CI/CD)

If using GitHub Actions, add secrets:

1. Go to your GitHub repository
2. Navigate to Settings → Secrets and variables → Actions
3. Click "New repository secret"
4. Add each variable as a secret

Example workflow file (`.github/workflows/deploy.yml`):

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        env:
          VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
          VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
          VITE_APP_ID: ${{ secrets.VITE_APP_ID }}
          VITE_API_ENV: production
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## Accessing Environment Variables in Code

### In TypeScript/JavaScript

Environment variables are accessed via `import.meta.env`:

```typescript
// Correct way
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Type-safe access
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_APP_ID: string;
  readonly VITE_API_ENV: string;
}
```

### Important Notes

1. **Prefix Required:** All environment variables must start with `VITE_` to be exposed to the client
2. **Build Time:** Variables are embedded at build time, not runtime
3. **No Secrets:** Never put sensitive secrets in `VITE_` variables (they're exposed in the client bundle)

## Troubleshooting

### Variables Not Loading

**Problem:** Environment variables are undefined

**Solutions:**
1. Check variable names start with `VITE_`
2. Restart development server after changing `.env`
3. Clear build cache: `rm -rf dist node_modules/.vite`
4. Rebuild: `npm run build`

### Variables Not Working in Production

**Problem:** App works locally but not in production

**Solutions:**
1. Verify variables are set in hosting platform
2. Check variable names match exactly (case-sensitive)
3. Redeploy after adding variables
4. Check build logs for errors

### Supabase Connection Errors

**Problem:** Cannot connect to Supabase

**Solutions:**
1. Verify `VITE_SUPABASE_URL` is correct
2. Check `VITE_SUPABASE_ANON_KEY` is the anon key (not service role key)
3. Ensure Supabase project is not paused
4. Check browser console for specific errors

### CORS Errors

**Problem:** CORS errors when accessing Supabase

**Solutions:**
1. Add your domain to Supabase allowed origins
2. Go to Supabase Dashboard → Settings → API
3. Add your production URL to "Allowed Origins"

## Security Best Practices

### DO ✅

- Use `VITE_` prefix for client-side variables
- Store sensitive keys in hosting platform's environment variables
- Use different Supabase projects for development and production
- Rotate keys periodically
- Use RLS policies to protect data

### DON'T ❌

- Commit `.env` files to version control
- Share environment variables in public channels
- Use service role keys in client-side code
- Hardcode API keys in source code
- Use production keys in development

## Environment Variable Checklist

Before deploying, verify:

- [ ] All required variables are set
- [ ] Variable names are correct (case-sensitive)
- [ ] Values are correct (no extra spaces)
- [ ] Supabase URL is accessible
- [ ] Supabase anon key is valid
- [ ] Variables are set in hosting platform
- [ ] Application builds successfully
- [ ] Application connects to Supabase

## Example .env.example File

Create this file for team members:

```env
# Supabase Configuration
# Get these from: https://app.supabase.com/project/_/settings/api
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# Application Configuration
VITE_APP_ID=your-app-id
VITE_API_ENV=development

# Instructions:
# 1. Copy this file to .env
# 2. Replace the placeholder values with your actual values
# 3. Never commit .env to version control
```

## Getting Help

If you're still having issues:

1. Check the browser console for errors
2. Check the network tab for failed requests
3. Verify Supabase project status
4. Review Supabase logs
5. Check hosting platform logs

## Additional Resources

- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- [Supabase API Settings](https://supabase.com/docs/guides/api)
- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
- [Netlify Environment Variables](https://docs.netlify.com/environment-variables/overview/)

---

**Last Updated:** 2025-01-27
