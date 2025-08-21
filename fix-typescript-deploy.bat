@echo off
echo 🔧 Fixing TypeScript errors and deploying...
echo.

cd /d D:\website

echo 📋 Adding TypeScript fixes...
git add .

echo 💾 Committing fixes...
git commit -m "Fix TypeScript strict mode errors - Replace 'any' types with proper types in subscribe route, BlogAnalytics, and supabase - Fix build errors for Vercel deployment"

echo 🚀 Pushing to GitHub...
git push origin main

if %errorlevel% equ 0 (
    echo.
    echo ✅ TypeScript fixes pushed successfully!
    echo.
    echo 🎯 Vercel will now rebuild with the fixes.
    echo Check your deployment at: https://vercel.com/dashboard
    echo.
) else (
    echo.
    echo ❌ Push failed. Try running: git pull origin main
    echo Then run this script again.
)

pause
