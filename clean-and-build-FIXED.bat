@echo off
setlocal enabledelayedexpansion

echo ========================================
echo  Cleaning and Rebuilding Website
echo ========================================
echo.

echo Step 1: Using npm clean script...
call npm run clean:windows
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: Clean failed, continuing anyway...
)

echo.
echo Step 2: Running fresh build...
call npm run build:windows

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo  Build Successful!
    echo ========================================
    echo.
    echo You can now commit your changes and push.
    exit /b 0
)

echo.
echo Build failed. Trying recovery...
echo.

echo Step 3: Reinstalling dependencies...
call npm ci
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: npm ci failed! Cannot proceed.
    echo Check your internet connection and package-lock.json
    pause
    exit /b 1
)

echo.
echo Step 4: Final build attempt...
call npm run build:windows

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo  Build Successful (after recovery)!
    echo ========================================
    exit /b 0
) else (
    echo.
    echo ========================================
    echo  BUILD FAILED - Manual intervention required
    echo ========================================
    echo Possible fixes:
    echo  1. Check for TypeScript errors
    echo  2. Verify all dependencies are installed
    echo  3. Check .env.local configuration
    echo  4. Try: npm install (instead of npm ci)
    pause
    exit /b 1
)