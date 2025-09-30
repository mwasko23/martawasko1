@echo off
echo ========================================
echo   Git Push - Google Analytics Setup
echo ========================================
echo.

cd /d "D:\website"

echo Checking current status...
git status
echo.

echo Adding new and modified files...
git add components/analytics/GoogleAnalytics.tsx
git add components/analytics/index.ts
git add app/layout.tsx

echo.
echo Files to be committed:
git status --short
echo.

echo Creating commit...
git commit -m "feat: Add Google Analytics (GA4) integration - Added GoogleAnalytics component with measurement ID G-GGHVP8BJJR - Integrated gtag.js using Next.js Script component for optimal performance - Added helper functions for custom event and pageview tracking - Updated layout.tsx to include site-wide analytics tracking"

echo.
echo Pushing to remote repository...
git push origin main

echo.
echo ========================================
echo   Push complete!
echo ========================================
echo.
echo Your changes have been pushed to: https://github.com/mwasko23/hitit-website
echo.
pause
