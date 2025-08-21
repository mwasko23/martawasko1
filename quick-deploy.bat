@echo off
echo =========================================
echo Quick Deploy (Skip Local Build Test)
echo =========================================
echo.
echo This will push changes directly to Vercel
echo which will handle the build process.
echo.

REM Clean cache first
if exist ".next" rmdir /s /q .next
if exist "node_modules\.cache" rmdir /s /q "node_modules\.cache"

echo Step 1: Adding all changes...
git add -A

echo.
echo Step 2: Committing fixes...
git commit -m "Fix: TypeScript errors for deployment - EmailCaptureModal: Fixed onClose parameter issue - Contact route: Updated Zod error handling - Modal: Updated endpoint to use /api/subscribe"

if errorlevel 1 (
    echo No new changes to commit, pushing existing commits...
)

echo.
echo Step 3: Pushing to main branch...
git push origin main

if errorlevel 1 (
    echo.
    echo ERROR: Push failed. Please check your git credentials.
    pause
    exit /b 1
)

echo.
echo =========================================
echo SUCCESS! Changes pushed to Vercel
echo =========================================
echo.
echo Vercel will now build and deploy your app.
echo Monitor the deployment at: https://vercel.com/dashboard
echo.
echo If Vercel build fails, run: clean-and-deploy.bat
echo.
pause
