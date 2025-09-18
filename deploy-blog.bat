@echo off
echo ========================================
echo  Building and Deploying Blog Posts
echo ========================================
echo.
echo Latest post: Bottom-Up Software - AI Democratizing the Build
echo.

echo Building the project...
call npm run build:windows

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Build failed! Please check the error messages above.
    pause
    exit /b 1
)

echo.
echo Committing changes...
git add lib/blog-posts.ts
git commit -m "Add blog post: Bottom-Up Software - Why AI Coding Is Democratizing the Build"

echo.
echo Pushing to repository...
git push origin main

echo.
echo ========================================
echo  Blog Posts Deployment Complete!
echo ========================================
echo.
echo Your blog posts are now live at:
echo.
echo 1. https://hitit.ai/blog/bottom-up-software-ai-democratizing-build
echo    Published: September 17, 2025
echo.
echo 2. https://hitit.ai/blog/claude-coder-monologues-instead-of-modules
echo    Published: September 8, 2025
echo.
pause
