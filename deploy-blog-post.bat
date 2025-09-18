@echo off
echo ========================================
echo   Deploying Ferrari Principle Blog Post
echo ========================================
echo.

echo Checking Git status...
git status

echo.
echo Adding changes to Git...
git add lib/blog-posts.ts

echo.
echo Committing changes...
git commit -m "Add Ferrari Principle blog post about AI code complexity"

echo.
echo Pushing to GitHub...
git push origin main

echo.
echo ========================================
echo   Deployment Complete!
echo ========================================
echo.
echo Your blog post will be live on Vercel in a few minutes.
echo Check the deployment status at: https://vercel.com/dashboard
echo.
pause
