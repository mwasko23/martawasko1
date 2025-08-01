@echo off
echo Cleaning build directories...
rmdir /s /q .next 2>nul
rmdir /s /q node_modules\.cache 2>nul

echo.
echo Rebuilding...
npm run build

echo.
echo Build complete!
pause