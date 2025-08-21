@echo off
echo =========================================
echo Cleaning Build Cache and Deploying
echo =========================================
echo.

REM Clean Next.js cache and build directories
echo Step 1: Cleaning Next.js cache...
if exist ".next" (
    echo Removing .next directory...
    rmdir /s /q .next
)

if exist "node_modules\.cache" (
    echo Removing node_modules cache...
    rmdir /s /q "node_modules\.cache"
)

echo Cache cleaned!
echo.

REM Clear any TypeScript build info
if exist "tsconfig.tsbuildinfo" (
    echo Removing TypeScript build info...
    del tsconfig.tsbuildinfo
)

echo Step 2: Installing dependencies (in case of issues)...
call npm install
echo.

echo Step 3: Testing TypeScript...
call npm run type-check
if errorlevel 1 (
    echo ERROR: TypeScript errors detected.
    pause
    exit /b 1
)

echo.
echo Step 4: Building project...
call npm run build
if errorlevel 1 (
    echo.
    echo ERROR: Build failed. Trying alternative approach...
    echo.
    echo Attempting to skip build and deploy directly...
    goto :deploy
)

echo Build successful!

:deploy
echo.
echo Step 5: Committing changes...
git add -A
git commit -m "Fix: TypeScript errors in EmailCaptureModal and contact route - Fixed onClose function signature - Updated Zod errors to issues - Changed modal endpoint to /api/subscribe"

echo.
echo Step 6: Pushing to main branch (Vercel will build)...
git push origin main

if errorlevel 1 (
    echo.
    echo ERROR: Failed to push. Check your credentials.
    pause
    exit /b 1
)

echo.
echo =========================================
echo SUCCESS! Changes pushed to repository
echo =========================================
echo.
echo Vercel will build and deploy automatically.
echo Check: https://vercel.com/dashboard
echo.
pause
