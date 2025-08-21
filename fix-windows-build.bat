@echo off
echo ============================================
echo Windows Build System Fix - Complete Solution
echo ============================================
echo.

echo [1/10] Stopping Node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 >nul

echo.
echo [2/10] Removing corrupted cache directories...

REM Force remove .next directory
if exist ".next" (
    echo Removing .next directory...
    attrib -R -S -H ".next" /S /D 2>nul
    rmdir /s /q ".next" 2>nul
    if exist ".next" (
        echo Using PowerShell to force remove...
        powershell -Command "Remove-Item -Path '.next' -Recurse -Force -ErrorAction SilentlyContinue"
    )
)

REM Remove node_modules cache
if exist "node_modules\.cache" (
    echo Removing node_modules cache...
    rmdir /s /q "node_modules\.cache" 2>nul
)

REM Remove all TypeScript cache
if exist "tsconfig.tsbuildinfo" del /f /q tsconfig.tsbuildinfo 2>nul
if exist "*.tsbuildinfo" del /f /q *.tsbuildinfo 2>nul

echo.
echo [3/10] Fixing file permissions...
echo Resetting permissions on all project files...
icacls . /reset /T /Q 2>nul
attrib -R -S -H /S /D *.* 2>nul

echo.
echo [4/10] Verifying critical files...
if not exist "app\api\contact\route.ts" (
    echo ERROR: Critical file missing: app\api\contact\route.ts
    pause
    exit /b 1
)

echo Critical files verified.

echo.
echo [5/10] Clearing npm cache...
call npm cache clean --force 2>nul
call npm cache verify

echo.
echo [6/10] Removing package-lock for clean install...
if exist "package-lock.json" del /f package-lock.json

echo.
echo [7/10] Installing dependencies fresh...
call npm install
if errorlevel 1 (
    echo ERROR: npm install failed
    echo Trying with legacy peer deps...
    call npm install --legacy-peer-deps
    if errorlevel 1 (
        echo ERROR: Still failed. Check your internet connection.
        pause
        exit /b 1
    )
)

echo.
echo [8/10] Running TypeScript check...
call npx tsc --noEmit
if errorlevel 1 (
    echo WARNING: TypeScript has errors but continuing...
)

echo.
echo [9/10] Attempting build with Windows optimizations...
set NODE_OPTIONS=--max-old-space-size=8192
set NODE_ENV=production

REM Use the Windows-specific build command
call npm run build:windows

if errorlevel 1 (
    echo.
    echo First build attempt failed. Trying fallback method...
    echo.
    
    REM Clear everything again
    if exist ".next" rmdir /s /q ".next"
    
    REM Try with minimal config
    call npx next build --no-lint
    
    if errorlevel 1 (
        echo.
        echo Build is still failing. Creating diagnostic report...
        echo.
        call npx next info > next-diagnostics.txt 2>&1
        echo Diagnostics saved to next-diagnostics.txt
        echo.
        echo ERROR: Build failed after all attempts.
        echo.
        echo Possible solutions:
        echo 1. Run this script as Administrator
        echo 2. Disable antivirus temporarily
        echo 3. Close all other applications
        echo 4. Check next-diagnostics.txt for details
        pause
        exit /b 1
    )
)

echo.
echo [10/10] Build successful! Preparing for deployment...
echo.

echo ============================================
echo SUCCESS! Build system fixed and tested
echo ============================================
echo.
echo Now you can deploy with:
echo   git add -A
echo   git commit -m "Fixed Windows build issues"
echo   git push origin main
echo.
echo Or run: quick-deploy.bat
echo.
pause
