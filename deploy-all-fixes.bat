@echo off
REM Comprehensive Fix and Deploy Script for Windows

echo =========================================
echo Fixing TypeScript Errors and Deploying
echo =========================================
echo.

REM Check if we're in the website directory
if not exist "package.json" (
    echo ERROR: Not in the website directory
    echo Please navigate to D:\website and run this script
    pause
    exit /b 1
)

echo Step 1: Checking for uncommitted changes...
git status --porcelain
echo.

echo Step 2: Running local TypeScript check...
call npm run type-check
if errorlevel 1 (
    echo.
    echo ERROR: TypeScript errors detected. Please fix them before deploying.
    pause
    exit /b 1
)

echo.
echo TypeScript check passed!
echo.

echo Step 3: Testing build locally...
echo This may take a minute...
call npm run build
if errorlevel 1 (
    echo.
    echo ERROR: Build failed. Please check the errors above.
    pause
    exit /b 1
)

echo.
echo Local build successful!
echo.

echo Step 4: Adding all changes to git...
git add -A
echo.

echo Step 5: Committing fixes...
git commit -m "Fix: TypeScript errors in EmailCaptureModal and contact route - Fixed onClose function signature in EmailCaptureModal - Updated Zod error handling from .errors to .issues - Changed modal API endpoint from /api/waitlist to /api/subscribe"

if errorlevel 1 (
    echo WARNING: No changes to commit or commit failed
    echo Continuing with push...
)

echo.
echo Step 6: Pushing to main branch...
git push origin main

if errorlevel 1 (
    echo.
    echo ERROR: Failed to push to remote repository
    echo Please check your git credentials and network connection
    pause
    exit /b 1
)

echo.
echo =========================================
echo SUCCESS! All fixes have been deployed
echo =========================================
echo.
echo Vercel will automatically build and deploy your changes.
echo Monitor deployment at: https://vercel.com/dashboard
echo.
echo The following issues were fixed:
echo - EmailCaptureModal: onClose function parameter issue
echo - Contact route: Zod error handling updated for v4
echo - Modal: API endpoint updated to use /api/subscribe
echo.
pause
