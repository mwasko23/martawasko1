@echo off
REM ============================================================
REM Git Backup Utility - Windows Batch Wrapper
REM Runs git_backup.py with any arguments passed
REM ============================================================

setlocal enabledelayedexpansion

REM Clear screen for clean output
cls

echo.
echo ============================================================
echo                 Git Backup Utility
echo             One-Click GitHub Backup
echo ============================================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python is not installed or not in PATH
    echo.
    echo Please install Python 3.x from:
    echo https://www.python.org/downloads/
    echo.
    echo Make sure to check "Add Python to PATH" during installation!
    echo.
    pause
    exit /b 1
)

REM Check if git_backup.py exists
if not exist "%~dp0git_backup.py" (
    echo [ERROR] git_backup.py not found in current directory
    echo.
    echo Please ensure git_backup.py is in the same folder as this batch file.
    echo.
    pause
    exit /b 1
)

REM Run the backup script with any provided arguments
REM %* passes all command line arguments to the Python script
python "%~dp0git_backup.py" %*

REM Capture the exit code
set EXIT_CODE=%ERRORLEVEL%

REM Add spacing before pause
echo.
echo ============================================================

REM Show appropriate message based on exit code
if %EXIT_CODE% equ 0 (
    echo.
    echo Backup process completed!
) else (
    echo.
    echo Backup process ended with errors (Exit code: %EXIT_CODE%)
)

echo.
echo Press any key to close this window...
pause >nul

exit /b %EXIT_CODE%