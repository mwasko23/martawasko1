@echo off
echo 🚀 Setting up analytics and SEO for your website...

if not exist package.json (
    echo ❌ Error: Please run this script from your website root directory (D:/website)
    exit /b 1
)

echo 📦 Installing analytics packages...
call npm install @vercel/analytics @next/third-parties

if %errorlevel% neq 0 (
    echo ❌ Failed to install packages!
    exit /b 1
)

echo ✅ Analytics packages installed successfully!

echo 🔧 Building the project to check for errors...
call npm run build

if %errorlevel% equ 0 (
    echo ✅ Build successful! Ready to deploy.
    
    echo 📤 Committing changes to Git...
    git add .
    git commit -m "Add comprehensive analytics tracking and SEO improvements - Added Google Analytics and Vercel Analytics - Implemented blog post analytics tracking - Added SEO metadata for all blog posts - Created tracking for email signups, podcast clicks, and related posts - Enhanced meta tags for social sharing"
    
    echo 🚀 Pushing to GitHub...
    git push origin main
    
    echo ✅ Deployment complete!
    echo.
    echo 🎯 Next steps:
    echo 1. Set up Google Analytics account and get your GA_ID
    echo 2. Add NEXT_PUBLIC_GA_ID to your .env.local file  
    echo 3. Set up Google Search Console
    echo 4. Monitor your analytics dashboard in a few hours
    echo.
    echo 📊 Your website now tracks:
    echo   ✓ Page views and user behavior
    echo   ✓ Email signup conversions
    echo   ✓ Blog post engagement (scroll depth, reading time)
    echo   ✓ Podcast link clicks
    echo   ✓ Related post navigation
    echo   ✓ Social sharing interactions
) else (
    echo ❌ Build failed! Please fix the errors before deploying.
    echo Check the error messages above for details.
    exit /b 1
)

pause
