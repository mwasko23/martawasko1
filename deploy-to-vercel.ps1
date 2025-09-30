Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Deploy to Git and Vercel - GA Integration" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Change to website directory
Set-Location -Path "D:\website"

# Check if we're in a git repository
if (-not (Test-Path .git)) {
    Write-Host "Error: Not in a Git repository!" -ForegroundColor Red
    exit 1
}

# Step 1: Show current status
Write-Host "[1/5] Current Git Status:" -ForegroundColor Yellow
git status
Write-Host ""

# Step 2: Add files
Write-Host "[2/5] Adding Google Analytics files..." -ForegroundColor Green
git add components/analytics/GoogleAnalytics.tsx
git add components/analytics/index.ts
git add app/layout.tsx

# Show what will be committed
Write-Host ""
Write-Host "Files to be committed:" -ForegroundColor Yellow
git diff --cached --name-status
Write-Host ""

# Ask for confirmation
$confirmation = Read-Host "Do you want to proceed with deployment? (y/n)"
if ($confirmation -ne 'y') {
    Write-Host "Deployment cancelled." -ForegroundColor Yellow
    exit 0
}

# Step 3: Commit
Write-Host ""
Write-Host "[3/5] Creating commit..." -ForegroundColor Green
$commitMessage = @"
feat: Add Google Analytics (GA4) integration

- Added GoogleAnalytics component with measurement ID G-GGHVP8BJJR
- Integrated gtag.js using Next.js Script component
- Added custom event tracking functions
- Optimized loading with afterInteractive strategy
"@

git commit -m $commitMessage

if ($LASTEXITCODE -ne 0) {
    Write-Host "Commit failed. Please check the error messages above." -ForegroundColor Red
    exit 1
}

Write-Host "Commit successful!" -ForegroundColor Green

# Step 4: Push to GitHub
Write-Host ""
Write-Host "[4/5] Pushing to GitHub..." -ForegroundColor Green
git push origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host "Push to GitHub failed. Please check your credentials and network connection." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "     Successfully pushed to GitHub!        " -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan

# Step 5: Deploy to Vercel
Write-Host ""
Write-Host "[5/5] Checking Vercel deployment options..." -ForegroundColor Green

# Check if Vercel CLI is installed
$vercelInstalled = Get-Command vercel -ErrorAction SilentlyContinue

if ($vercelInstalled) {
    Write-Host "Vercel CLI detected. Starting deployment..." -ForegroundColor Green
    
    # Ask for deployment type
    Write-Host ""
    Write-Host "Deployment options:" -ForegroundColor Yellow
    Write-Host "1. Production deployment (--prod)" -ForegroundColor White
    Write-Host "2. Preview deployment" -ForegroundColor White
    Write-Host "3. Skip Vercel CLI deployment (use auto-deploy from Git)" -ForegroundColor White
    
    $deployChoice = Read-Host "Choose option (1/2/3)"
    
    switch ($deployChoice) {
        "1" {
            Write-Host "Running production deployment..." -ForegroundColor Green
            vercel --prod
        }
        "2" {
            Write-Host "Running preview deployment..." -ForegroundColor Green
            vercel
        }
        "3" {
            Write-Host "Skipping CLI deployment. Vercel will auto-deploy from Git push." -ForegroundColor Yellow
        }
        default {
            Write-Host "Invalid choice. Skipping CLI deployment." -ForegroundColor Yellow
        }
    }
} else {
    Write-Host "Vercel CLI is not installed." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To install Vercel CLI, run:" -ForegroundColor White
    Write-Host "  npm i -g vercel" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "After installation, run:" -ForegroundColor White
    Write-Host "  vercel" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "NOTE: If your GitHub is connected to Vercel," -ForegroundColor Green
    Write-Host "the deployment will happen automatically from the Git push!" -ForegroundColor Green
}

# Final summary
Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "         Deployment Summary                " -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "GitHub Repository:" -ForegroundColor White
Write-Host "  https://github.com/mwasko23/hitit-website" -ForegroundColor Blue
Write-Host ""
Write-Host "Vercel Dashboard:" -ForegroundColor White
Write-Host "  https://vercel.com/dashboard" -ForegroundColor Blue
Write-Host ""
Write-Host "Your Website:" -ForegroundColor White
Write-Host "  https://hitit.ai" -ForegroundColor Blue
Write-Host ""
Write-Host "Google Analytics Dashboard:" -ForegroundColor White
Write-Host "  https://analytics.google.com" -ForegroundColor Blue
Write-Host ""
Write-Host "Google Analytics is now active and tracking!" -ForegroundColor Green
Write-Host "Check real-time reports to verify installation." -ForegroundColor Green
Write-Host ""
Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
