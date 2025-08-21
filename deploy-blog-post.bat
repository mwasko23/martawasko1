@echo off
echo 🚀 Deploying your new blog post to Vercel...
echo.
echo 📝 Blog: "The Great GPT Gaslight of 2025"
echo.

cd /d D:\website

echo 📋 Checking git status...
git status

echo.
echo 📦 Adding all changes...
git add .

echo.
echo 💾 Committing changes...
git commit -m "Add new blog post: The Great GPT Gaslight of 2025 - Replaced 'Coming Soon: Shadow IT Confessions' with new blog - Documents the OpenAI GPT-4o to GPT-5 downgrade experience - Explores the reality of AI limitations vs marketing hype - Personal journey from AI collaboration myth to clear-eyed building"

echo.
echo 🚀 Pushing to GitHub (which triggers Vercel deployment)...
git push origin main

if %errorlevel% equ 0 (
    echo.
    echo ✅ Success! Your blog post has been pushed to GitHub.
    echo.
    echo 🎯 What happens next:
    echo   1. Vercel will automatically detect the push
    echo   2. It will build and deploy your website (takes ~1-2 minutes)
    echo   3. Your new blog post will be live!
    echo.
    echo 🌐 Check your deployment status at:
    echo   https://vercel.com/dashboard
    echo.
    echo 📖 Your blog will be live at:
    echo   https://[your-domain]/blog/the-great-gpt-gaslight-2025
    echo.
) else (
    echo.
    echo ❌ Push failed! 
    echo.
    echo Common fixes:
    echo   1. Make sure you're connected to the internet
    echo   2. Check if you're logged into GitHub: git config --list
    echo   3. Try: git pull origin main (to sync first)
    echo   4. Then run this script again
    echo.
)

pause
