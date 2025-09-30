Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Git Push - Google Analytics Setup   " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Change to website directory
Set-Location -Path "D:\website"

# Check if we're in a git repository
if (-not (Test-Path .git)) {
    Write-Host "Error: Not in a Git repository!" -ForegroundColor Red
    exit 1
}

# Show current status
Write-Host "Current Git Status:" -ForegroundColor Yellow
git status
Write-Host ""

# Add the specific files
Write-Host "Adding Google Analytics files..." -ForegroundColor Green
git add components/analytics/GoogleAnalytics.tsx
git add components/analytics/index.ts
git add app/layout.tsx

# Show what will be committed
Write-Host ""
Write-Host "Files to be committed:" -ForegroundColor Yellow
git diff --cached --name-status
Write-Host ""

# Ask for confirmation
$confirmation = Read-Host "Do you want to commit and push these changes? (y/n)"
if ($confirmation -ne 'y') {
    Write-Host "Operation cancelled." -ForegroundColor Yellow
    exit 0
}

# Commit the changes
Write-Host ""
Write-Host "Creating commit..." -ForegroundColor Green
$commitMessage = @"
feat: Add Google Analytics (GA4) integration

- Added GoogleAnalytics component with measurement ID G-GGHVP8BJJR
- Integrated gtag.js using Next.js Script component for optimal performance
- Added helper functions for custom event and pageview tracking
- Updated layout.tsx to include site-wide analytics tracking
"@

git commit -m $commitMessage

if ($LASTEXITCODE -eq 0) {
    Write-Host "Commit successful!" -ForegroundColor Green
    Write-Host ""
    
    # Push to remote
    Write-Host "Pushing to remote repository..." -ForegroundColor Green
    git push origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "========================================" -ForegroundColor Cyan
        Write-Host "         Push Successful!              " -ForegroundColor Green
        Write-Host "========================================" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Your changes have been pushed to:" -ForegroundColor White
        Write-Host "https://github.com/mwasko23/hitit-website" -ForegroundColor Blue
        Write-Host ""
        Write-Host "Google Analytics is now integrated!" -ForegroundColor Green
    } else {
        Write-Host "Push failed. Please check your credentials and network connection." -ForegroundColor Red
    }
} else {
    Write-Host "Commit failed. Please check the error messages above." -ForegroundColor Red
}

Write-Host ""
Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
