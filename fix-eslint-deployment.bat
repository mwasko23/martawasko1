@echo off
echo 🔧 Comprehensive fix for deployment issues...
echo.

cd /d D:\website

echo Step 1: Removing old ESLint config...
del .eslintrc.json 2>nul

echo.
echo Step 2: Clearing build cache...
if exist .next (
    echo Removing .next folder...
    rmdir /s /q .next
)

if exist node_modules\.cache (
    echo Removing node_modules cache...
    rmdir /s /q node_modules\.cache
)

echo.
echo Step 3: Adding all changes...
git add -A

echo.
echo Step 4: Committing fixes...
git commit -m "Fix ESLint configuration for Next.js - Remove .eslintrc.json and use .eslintrc.js - Fix compatibility with ESLint 9.x - Clear build cache"

echo.
echo Step 5: Pushing to GitHub...
git push origin main

if %errorlevel% equ 0 (
    echo.
    echo ✅ All fixes pushed successfully!
    echo.
    echo 🎯 Vercel should now build successfully.
    echo.
    echo Monitor deployment at: https://vercel.com/dashboard
    echo.
    echo Your blog will be at: https://www.hitit.ai/blog/the-great-gpt-gaslight-2025
) else (
    echo.
    echo ⚠️ Check if changes were already pushed.
)

pause
