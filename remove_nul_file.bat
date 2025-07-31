@echo off
echo Attempting to remove the problematic 'nul' file...
echo.

REM Method 1: Using del with UNC path
echo Method 1: Using DEL with UNC path
del "\\?\%CD%\nul" 2>nul
if not exist nul (
    echo SUCCESS: File removed using DEL with UNC path
    goto :end
)

REM Method 2: Using rd (remove directory) in case it's a directory
echo Method 2: Trying RD (remove directory)
rd "\\?\%CD%\nul" 2>nul
if not exist nul (
    echo SUCCESS: Directory removed using RD with UNC path
    goto :end
)

REM Method 3: Using PowerShell
echo Method 3: Using PowerShell
powershell -Command "Remove-Item -Path '\\?\%CD%\nul' -Force -ErrorAction SilentlyContinue"
if not exist nul (
    echo SUCCESS: File removed using PowerShell
    goto :end
)

echo.
echo ERROR: Could not remove the file. Try running this script as Administrator.
echo You may also try manually in PowerShell with: Remove-Item "\\?\D:\website\nul" -Force

:end
echo.
pause