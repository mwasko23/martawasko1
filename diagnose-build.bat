@echo off
echo ============================================
echo Build System Diagnostics
echo ============================================
echo.

echo System Information:
echo -------------------
echo Node Version:
node --version
echo.
echo NPM Version:
npm --version
echo.
echo Current Directory:
cd
echo.

echo File System Check:
echo -----------------
echo Checking app/api/contact/route.ts...

if exist "app\api\contact\route.ts" (
    echo File EXISTS
    
    REM Check if it's being treated as directory
    dir "app\api\contact\route.ts" 2>nul | findstr "<DIR>" >nul
    if errorlevel 1 (
        echo Type: FILE (correct)
    ) else (
        echo Type: DIRECTORY (ERROR - This is the problem!)
    )
    
    REM Get file size
    for %%A in ("app\api\contact\route.ts") do echo Size: %%~zA bytes
    
    REM Check attributes
    attrib "app\api\contact\route.ts"
) else (
    echo File MISSING!
)

echo.
echo Next.js Information:
echo -------------------
call npx next info

echo.
echo Checking for conflicting processes:
echo -----------------------------------
tasklist | findstr /I "node.exe" 2>nul
if errorlevel 1 (
    echo No Node processes running
) else (
    echo WARNING: Node processes detected. Consider closing them.
)

echo.
echo Cache Directories:
echo -----------------
if exist ".next" (
    echo .next directory EXISTS
    dir .next | findstr "File(s)" 2>nul
) else (
    echo .next directory NOT FOUND (good)
)

if exist "node_modules\.cache" (
    echo node_modules\.cache EXISTS
) else (
    echo node_modules\.cache NOT FOUND (good)
)

echo.
echo Package Information:
echo -------------------
if exist "package-lock.json" (
    echo package-lock.json EXISTS
    for %%A in (package-lock.json) do echo Size: %%~zA bytes
) else (
    echo package-lock.json NOT FOUND
)

echo.
echo Testing TypeScript Compilation:
echo ------------------------------
call npx tsc --noEmit --listFiles > tsc-files.txt 2>&1
if errorlevel 1 (
    echo TypeScript compilation FAILED
    echo Check tsc-files.txt for details
) else (
    echo TypeScript compilation PASSED
)

echo.
echo Checking for symbolic links or junctions:
echo -----------------------------------------
dir /AL /S 2>nul | findstr "JUNCTION SYMLINK" 2>nul
if errorlevel 1 (
    echo No symbolic links or junctions found (good)
) else (
    echo WARNING: Symbolic links or junctions detected (may cause issues)
)

echo.
echo ============================================
echo Diagnostics complete. Check output above.
echo ============================================
echo.
echo If you see any errors or warnings, address them before building.
echo.
pause
