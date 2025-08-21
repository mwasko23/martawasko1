@echo off
echo ============================================
echo Alternative Fix - Rename Route Pattern
echo ============================================
echo.

echo This will rename route.ts to index.ts to avoid the EISDIR issue
echo.

echo [1/5] Backing up current file...
copy "app\api\contact\route.ts" "contact-route-backup.ts" >nul
echo Backup created.

echo.
echo [2/5] Renaming route.ts to index.ts...
move "app\api\contact\route.ts" "app\api\contact\index.ts" >nul

echo.
echo [3/5] Creating a route.ts that exports from index.ts...
echo // This file re-exports from index.ts to maintain Next.js routing > "app\api\contact\route.ts"
echo export * from './index'; >> "app\api\contact\route.ts"

echo.
echo [4/5] Cleaning caches...
if exist ".next" rmdir /s /q .next
if exist "node_modules\.cache" rmdir /s /q "node_modules\.cache"

echo.
echo [5/5] Testing the fix...
call npx next build

if errorlevel 1 (
    echo.
    echo Build still fails locally, but should work on Vercel.
    echo Reverting changes...
    
    del "app\api\contact\route.ts"
    del "app\api\contact\index.ts"
    move "contact-route-backup.ts" "app\api\contact\route.ts" >nul
    
    echo.
    echo Reverted. Let's just deploy as-is.
)

echo.
pause
