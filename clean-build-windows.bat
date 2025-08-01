@echo off
echo Cleaning Next.js build cache...

REM Remove .next directory
if exist .next (
    echo Removing .next directory...
    rmdir /s /q .next
)

REM Remove node_modules/.cache if it exists
if exist node_modules\.cache (
    echo Removing node_modules cache...
    rmdir /s /q node_modules\.cache
)

REM Remove any .next.tmp directories
if exist .next.tmp* (
    echo Removing temporary .next directories...
    for /d %%i in (.next.tmp*) do rmdir /s /q "%%i"
)

echo Clean complete!
echo.
echo Now run: npm run build
