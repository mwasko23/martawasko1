@echo off
echo 🚀 Final deployment push for your blog post...
echo.

cd /d D:\website

echo 📋 Checking status...
git status

echo.
echo 📦 Adding all files...
git add .

echo.
echo 💾 Committing all changes...
git commit -m "Complete blog deployment with all TypeScript fixes - Restore strict ESLint rules - Keep TypeScript fixes in place - Blog post: The Great GPT Gaslight of 2025"

echo.
echo 🚀 Pushing to GitHub...
git push origin main

if %errorlevel% equ 0 (
    echo.
    echo ✅ All changes pushed successfully!
    echo.
    echo 🎯 Vercel is now building your site...
    echo Monitor at: https://vercel.com/dashboard
    echo.
    echo 📝 Your blog will be live at:
    echo https://www.hitit.ai/blog/the-great-gpt-gaslight-2025
    echo.
) else (
    echo.
    echo ⚠️ If push says "Everything up-to-date", your changes are already on GitHub.
    echo Check Vercel dashboard for deployment status.
)

pause
