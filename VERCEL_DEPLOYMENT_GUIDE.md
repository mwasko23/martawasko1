# Vercel Deployment Guide

## Quick Deploy (Recommended if GitHub is connected to Vercel)

Since your GitHub repository is likely already connected to Vercel, pushing to GitHub will automatically trigger a deployment. 

### Use the quick deploy script:
```cmd
quick-deploy.bat
```

This will:
1. Add all changes to Git
2. Commit with a descriptive message
3. Push to GitHub
4. Trigger automatic Vercel deployment

## Full Deployment Options

### Option 1: PowerShell Script (Interactive)
```powershell
.\deploy-to-vercel.ps1
```
- Asks for confirmation at each step
- Gives you deployment options
- Shows detailed progress

### Option 2: Batch Script (Automatic)
```cmd
deploy-to-vercel.bat
```
- Runs all steps automatically
- Checks for Vercel CLI
- Attempts direct deployment if CLI is available

### Option 3: Manual Deployment

#### Step 1: Push to GitHub
```bash
git add .
git commit -m "feat: Add Google Analytics integration"
git push origin main
```

#### Step 2: Deploy to Vercel

**If Vercel is connected to your GitHub (most common):**
- The deployment happens automatically after pushing to GitHub
- Check status at: https://vercel.com/dashboard

**If using Vercel CLI:**
```bash
# Install Vercel CLI (if not installed)
npm i -g vercel

# Deploy to production
vercel --prod

# Or deploy a preview
vercel
```

## Vercel CLI Setup (Optional)

If you want to use Vercel CLI for manual deployments:

### 1. Install Vercel CLI
```bash
npm i -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Link your project
```bash
cd D:\website
vercel link
```

### 4. Deploy
```bash
# Production deployment
vercel --prod

# Preview deployment
vercel
```

## Checking Deployment Status

### 1. Vercel Dashboard
- Visit: https://vercel.com/dashboard
- You'll see deployment status and history

### 2. GitHub Integration
- Check your repository: https://github.com/mwasko23/hitit-website
- Look for deployment status checks on commits

### 3. Your Live Site
- Production: https://hitit.ai
- Preview URLs are provided by Vercel for each deployment

## Environment Variables

If your `.env.local` variables need to be in Vercel:

1. Go to: https://vercel.com/dashboard
2. Select your project
3. Go to Settings → Environment Variables
4. Add your variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_KEY`
   - `RESEND_API_KEY`
   - `EMAIL_FROM`

## Troubleshooting

### Build Fails on Vercel
1. Check build logs in Vercel Dashboard
2. Ensure all dependencies are in `package.json`
3. Check for TypeScript errors: `npm run type-check`

### Environment Variables Not Working
1. Make sure they're added in Vercel Dashboard
2. Rebuild after adding variables
3. Use `NEXT_PUBLIC_` prefix for client-side variables

### Google Analytics Not Tracking
1. Wait 24-48 hours for full data
2. Check Real-time reports first
3. Verify the measurement ID is correct
4. Check for ad blockers during testing

## Deployment Workflow Summary

```
Your Code → Git Push → GitHub → Vercel Auto-Deploy → Live Site
     ↓          ↓          ↓              ↓               ↓
   Local      Commit    Remote       Build & Deploy    hitit.ai
```

## Quick Commands Reference

```bash
# Quick deploy (Git + auto Vercel)
quick-deploy.bat

# Interactive deploy with options
.\deploy-to-vercel.ps1

# Just Git push
git-push-analytics.bat

# Manual Vercel deploy (if CLI installed)
vercel --prod
```
