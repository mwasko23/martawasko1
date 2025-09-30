@echo off
echo ============================================
echo   Quick Deploy (Git + Auto Vercel)
echo ============================================
echo.

cd /d "D:\website"

REM Quick add all changes
git add .

REM Show what's being committed
echo Files to be committed:
git status --short
echo.

REM Commit with a message
git commit -m "feat: Add Google Analytics (GA4) integration with measurement ID G-GGHVP8BJJR"

REM Push to GitHub (this triggers Vercel auto-deploy)
git push origin main

echo.
echo ============================================
echo   Deployment Complete!
echo ============================================
echo.
echo GitHub: https://github.com/mwasko23/hitit-website
echo.
echo Vercel will auto-deploy from your GitHub push.
echo Check status at: https://vercel.com/dashboard
echo.
echo Your site will be updated at: https://hitit.ai
echo.
pause
