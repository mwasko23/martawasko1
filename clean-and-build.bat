@echo off
echo ========================================
echo  Cleaning and Rebuilding Website
echo ========================================
echo.

echo Step 1: Cleaning build directories...
if exist .next (
    echo Removing .next directory...
    rmdir /s /q .next
)

if exist node_modules\.cache (
    echo Removing node_modules cache...
    rmdir /s /q node_modules\.cache
)

echo.
echo Step 2: Running fresh build...
call npm run build:windows

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Build still failing. Trying alternative approach...
    echo.
    echo Step 3: Reinstalling dependencies...
    call npm ci
    echo.
    echo Step 4: Attempting build again...
    call npm run build:windows
)

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo  Build Successful!
    echo ========================================
    echo.
    echo Now you can commit and push:
    echo   git add lib/blog-posts.ts
    echo   git commit -m "Add two new blog posts about AI coding"
    echo   git push origin main
    echo.
) else (
    echo.
    echo Build failed. Please check the error messages above.
    echo You may need to run: npm install
)

pause
