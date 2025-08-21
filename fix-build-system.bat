@echo off
echo ==========================================
echo Complete System Cleanup and Repair
echo ==========================================
echo.

echo Step 1: Stopping any running Node processes...
taskkill /F /IM node.exe 2>nul
if %errorlevel% == 0 (
    echo Node processes terminated.
    timeout /t 2 >nul
) else (
    echo No Node processes were running.
)
echo.

echo Step 2: Removing all build artifacts...
echo.

REM Remove Next.js build directory
if exist ".next" (
    echo Removing .next directory...
    rmdir /s /q .next 2>nul
    if exist ".next" (
        echo Failed to remove .next, trying with force...
        rd /s /q ".next"
    )
)

REM Remove Node modules cache
if exist "node_modules\.cache" (
    echo Removing node_modules cache...
    rmdir /s /q "node_modules\.cache" 2>nul
)

REM Remove TypeScript build info
if exist "tsconfig.tsbuildinfo" (
    echo Removing TypeScript build info...
    del /f /q tsconfig.tsbuildinfo 2>nul
)

REM Remove any temp files
if exist "*.tmp" del /f /q *.tmp 2>nul
if exist "npm-debug.log*" del /f /q npm-debug.log* 2>nul

echo.
echo Step 3: Checking for file system issues...

REM Check if route.ts is accessible
if not exist "app\api\contact\route.ts" (
    echo ERROR: route.ts file not found!
    pause
    exit /b 1
)

REM Verify it's actually a file
for %%F in ("app\api\contact\route.ts") do (
    if exist "%%~fF\" (
        echo ERROR: route.ts is being seen as a directory!
        echo Attempting to fix...
    ) else (
        echo route.ts is correctly recognized as a file.
    )
)

echo.
echo Step 4: Resetting file attributes...
attrib -R -S -H "app\api\contact\route.ts" 2>nul
attrib -R -S -H /S /D * 2>nul

echo.
echo Step 5: Clearing npm cache...
call npm cache clean --force
echo.

echo Step 6: Reinstalling dependencies...
echo Removing package-lock.json for fresh install...
if exist "package-lock.json" (
    del /f package-lock.json
)

call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Step 7: Testing TypeScript compilation...
call npx tsc --noEmit
if errorlevel 1 (
    echo TypeScript compilation failed!
    pause
    exit /b 1
)

echo TypeScript compilation successful!
echo.

echo Step 8: Attempting build with clean state...
set NODE_OPTIONS=--max-old-space-size=8192
call npm run build

if errorlevel 1 (
    echo.
    echo Build still failing. Checking for specific issues...
    echo.
    
    REM Try to identify the specific issue
    call npx next build --debug > build-debug.log 2>&1
    echo Debug output saved to build-debug.log
    
    echo.
    echo Attempting alternative build approach...
    echo.
    
    REM Try building with different configuration
    set NODE_ENV=production
    call npx next build
    
    if errorlevel 1 (
        echo.
        echo Build failed even with alternative approach.
        echo Please check build-debug.log for details.
        pause
        exit /b 1
    )
)

echo.
echo ==========================================
echo SUCCESS! Build completed successfully
echo ==========================================
echo.
echo Ready to deploy. Run: git add -A && git commit -m "Fixed build issues" && git push
echo.
pause
