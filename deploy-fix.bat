@echo off
echo ========================================
echo Deploying Zod Error Fix
echo ========================================
echo.

REM Check if git is available
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed or not in PATH
    pause
    exit /b 1
)

echo Step 1: Adding changes to git...
git add app/api/contact/route.ts
if errorlevel 1 (
    echo ERROR: Failed to add files to git
    pause
    exit /b 1
)

echo.
echo Step 2: Committing the fix...
git commit -m "Fix: Update Zod error handling from .errors to .issues for Zod v4 compatibility"
if errorlevel 1 (
    echo WARNING: No changes to commit or commit failed
    echo Continuing with push...
)

echo.
echo Step 3: Pushing to main branch...
git push origin main
if errorlevel 1 (
    echo ERROR: Failed to push to remote repository
    echo Please check your git credentials and network connection
    pause
    exit /b 1
)

echo.
echo ========================================
echo SUCCESS! Fix has been deployed to Vercel
echo ========================================
echo.
echo Vercel will automatically build and deploy your changes.
echo Check the deployment status at: https://vercel.com/dashboard
echo.
pause
