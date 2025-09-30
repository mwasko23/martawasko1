@echo off
echo ============================================
echo   Deploy to Git and Vercel - GA Integration
echo ============================================
echo.

cd /d "D:\website"

echo [1/5] Checking current status...
git status
echo.

echo [2/5] Adding Google Analytics files...
git add components/analytics/GoogleAnalytics.tsx
git add components/analytics/index.ts
git add app/layout.tsx

echo.
echo Files to be committed:
git diff --cached --name-status
echo.

echo [3/5] Creating commit...
git commit -m "feat: Add Google Analytics (GA4) integration - Added GoogleAnalytics component with measurement ID G-GGHVP8BJJR - Integrated gtag.js using Next.js Script component - Added custom event tracking functions"

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Commit failed. Please check the error messages above.
    pause
    exit /b 1
)

echo.
echo [4/5] Pushing to GitHub...
git push origin main

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Push to GitHub failed.
    echo Please check your credentials and network connection.
    pause
    exit /b 1
)

echo.
echo ============================================
echo   Successfully pushed to GitHub!
echo ============================================
echo.
echo [5/5] Deploying to Vercel...
echo.

REM Check if Vercel CLI is installed
where vercel >nul 2>nul
if %errorlevel% neq 0 (
    echo Vercel CLI is not installed or not in PATH.
    echo.
    echo To install Vercel CLI:
    echo   npm i -g vercel
    echo.
    echo After installation, run: vercel
    echo.
    echo Alternatively, Vercel will auto-deploy from your GitHub push if connected.
    echo Check deployment status at: https://vercel.com/dashboard
) else (
    echo Running Vercel deployment...
    vercel --prod
    
    if %errorlevel% eq 0 (
        echo.
        echo ============================================
        echo   Deployment Successful!
        echo ============================================
    )
)

echo.
echo ============================================
echo   Deployment Summary:
echo ============================================
echo - GitHub: https://github.com/mwasko23/hitit-website
echo - Vercel Dashboard: https://vercel.com/dashboard
echo - Your Site: https://hitit.ai
echo.
echo Google Analytics will start tracking visitors immediately!
echo Check real-time reports at: https://analytics.google.com
echo.
pause
