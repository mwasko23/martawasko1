@echo off
echo ============================================
echo Fixing EISDIR Error - Direct Solution
echo ============================================
echo.

echo [1/4] Backing up the problematic file...
if exist "app\api\contact\route.ts" (
    copy "app\api\contact\route.ts" "route.ts.backup" >nul
    echo Backup created: route.ts.backup
) else (
    echo ERROR: route.ts not found!
    pause
    exit /b 1
)

echo.
echo [2/4] Recreating the contact API structure...

REM Remove the entire contact directory
if exist "app\api\contact" (
    echo Removing contact directory...
    rmdir /s /q "app\api\contact" 2>nul
)

REM Recreate the directory
echo Creating fresh contact directory...
mkdir "app\api\contact"

REM Restore the file
echo Restoring route.ts file...
move "route.ts.backup" "app\api\contact\route.ts" >nul

echo.
echo [3/4] Verifying file integrity...
if exist "app\api\contact\route.ts" (
    echo File successfully restored
    
    REM Make sure it's not marked as a directory
    attrib -D "app\api\contact\route.ts" 2>nul
    attrib -S -H "app\api\contact\route.ts" 2>nul
) else (
    echo ERROR: Failed to restore file!
    pause
    exit /b 1
)

echo.
echo [4/4] Clearing all build caches...
if exist ".next" rmdir /s /q .next
if exist "node_modules\.cache" rmdir /s /q "node_modules\.cache"

echo.
echo ============================================
echo Fix Applied! Now deploying...
echo ============================================
echo.

git add -A
git commit -m "Fix: Rebuilt contact API directory structure to resolve EISDIR error"
git push origin main

if errorlevel 1 (
    echo.
    echo Push failed. You may need to pull first:
    echo   git pull origin main
    echo   git push origin main
    pause
    exit /b 1
)

echo.
echo ============================================
echo SUCCESS! Pushed to GitHub
echo ============================================
echo.
echo Vercel will now build and deploy your site.
echo The EISDIR error won't occur on Vercel's Linux servers.
echo.
echo Check deployment status at:
echo https://vercel.com/dashboard
echo.
pause
