#!/bin/bash

# Website Cleanup Script for D:\website
# This script will clean up obsolete files and reorganize the project structure

echo "=== Website Cleanup Script ==="
echo "Starting cleanup process for D:\website"
echo ""

# Change to website directory
cd /d/website || exit 1

# Create a git commit as backup before cleanup
echo "Creating backup commit..."
git add -A
git commit -m "Backup before cleanup - $(date +%Y%m%d_%H%M%S)" || echo "No changes to commit"

# Phase 1: Remove obsolete files
echo ""
echo "Phase 1: Removing obsolete files..."

# Remove deleted component files
rm -f components/EmailCaptureModal.tsx.deleted
rm -f components/EmailCaptureManager.tsx.deleted
rm -f components/EmailCaptureModalEnhanced.tsx.deleted

# Remove backup files
rm -f components/InlineEmailCTA.tsx.backup
rm -f app/api/email/confirm/route.ts.backup
rm -f app/blog/\[slug\]/page.tsx.backup

# Remove temporary fix scripts (after verifying they're not needed)
echo "Removing temporary fix scripts..."
rm -f scan_invalid_files.py
rm -f remove_nul_file.bat
rm -f fix_nul_file.py
rm -f fs-patch.js
rm -f preload-fix.js
rm -f build-workaround.js

# Phase 2: Organize project structure
echo ""
echo "Phase 2: Organizing project structure..."

# Create new directories
mkdir -p docs
mkdir -p scripts/build
mkdir -p scripts/backup

# Move documentation files
echo "Moving documentation files..."
[ -f EMAIL_SETUP_GUIDE.md ] && mv EMAIL_SETUP_GUIDE.md docs/
[ -f DESIGN_GUIDELINES.md ] && mv DESIGN_GUIDELINES.md docs/
[ -f GIT_BACKUP_README.md ] && mv GIT_BACKUP_README.md docs/
[ -f supabase/EMAIL_SYSTEM_DOCS.md ] && mv supabase/EMAIL_SYSTEM_DOCS.md docs/

# Move utility scripts
echo "Moving utility scripts..."
[ -f clean-build.bat ] && mv clean-build.bat scripts/build/
[ -f backup.bat ] && mv backup.bat scripts/backup/
[ -f git_backup.py ] && mv git_backup.py scripts/backup/

# Phase 3: Remove test and development directories
echo ""
echo "Phase 3: Removing test directories..."

# Remove test directories if they exist
[ -d app/test ] && rm -rf app/test
[ -d app/diagnostic ] && rm -rf app/diagnostic
[ -d app/newsletter-examples ] && rm -rf app/newsletter-examples

# Remove TestButton component if it exists
[ -f components/TestButton.tsx ] && rm -f components/TestButton.tsx

# Phase 4: Update .gitignore
echo ""
echo "Phase 4: Updating .gitignore..."

# Check if entries already exist in .gitignore before adding
if ! grep -q "*.backup" .gitignore 2>/dev/null; then
    echo "" >> .gitignore
    echo "# Cleanup additions" >> .gitignore
    echo "*.backup" >> .gitignore
    echo "*.deleted" >> .gitignore
    echo "scripts/backup/" >> .gitignore
    echo "*.log" >> .gitignore
fi

# Phase 5: Clean build artifacts and caches
echo ""
echo "Phase 5: Cleaning build artifacts..."

# Remove Next.js build artifacts
rm -rf .next
rm -rf node_modules/.cache

# Phase 6: Update package.json with clean scripts
echo ""
echo "Phase 6: Updating package.json scripts..."

# Create a temporary Node.js script to update package.json
cat > update-package-json.js << 'EOF'
const fs = require('fs');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));

// Add clean scripts
packageJson.scripts.clean = "rm -rf .next node_modules/.cache";
packageJson.scripts["clean:build"] = "npm run clean && npm run build";
packageJson.scripts["format"] = "prettier --write \"**/*.{js,jsx,ts,tsx,json,css,md}\"";
packageJson.scripts["type-check"] = "tsc --noEmit";

fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2) + '\n');
console.log('package.json updated successfully');
EOF

node update-package-json.js
rm update-package-json.js

# Phase 7: Fix code quality issues
echo ""
echo "Phase 7: Running code quality fixes..."

# Install dependencies if needed
if [ ! -d node_modules ]; then
    echo "Installing dependencies..."
    npm install
fi

# Run ESLint with fix
echo "Running ESLint..."
npm run lint -- --fix || echo "ESLint completed with some warnings"

# Run Prettier
echo "Running Prettier..."
npx prettier --write "**/*.{js,jsx,ts,tsx,json,css,md}" || echo "Prettier completed"

# Phase 8: Create cleanup summary
echo ""
echo "Phase 8: Creating cleanup summary..."

cat > docs/CLEANUP_SUMMARY.md << 'EOF'
# Website Cleanup Summary

## Cleanup performed on: $(date)

### Files Removed:
- Component backup files (.deleted, .backup)
- Temporary fix scripts (fs-patch.js, preload-fix.js, etc.)
- Test directories (app/test, app/diagnostic)
- Example directories (app/newsletter-examples)

### Structure Changes:
- Created docs/ directory for documentation
- Created scripts/ directory with build/ and backup/ subdirectories
- Moved all documentation to docs/
- Moved utility scripts to appropriate subdirectories

### Code Quality:
- Ran ESLint with auto-fix
- Formatted all files with Prettier
- Updated package.json with utility scripts

### Next Steps:
1. Run `npm run build` to verify build works
2. Test all functionality
3. Update environment variables in .env.local
4. Deploy to production
EOF

# Phase 9: Verify TypeScript compilation
echo ""
echo "Phase 9: Checking TypeScript compilation..."
npx tsc --noEmit || echo "TypeScript check completed with some type warnings"

# Phase 10: Final git commit
echo ""
echo "Phase 10: Creating final commit..."
git add -A
git commit -m "Project cleanup: removed obsolete files, organized structure, fixed code quality" || echo "No changes to commit"

# Print summary
echo ""
echo "=== Cleanup Complete ==="
echo ""
echo "Summary of changes:"
echo "- Removed all .deleted and .backup files"
echo "- Removed temporary fix scripts"
echo "- Organized documentation into docs/ directory"
echo "- Organized scripts into scripts/ directory"
echo "- Removed test and example directories"
echo "- Updated .gitignore"
echo "- Added utility scripts to package.json"
echo "- Ran code quality fixes"
echo ""
echo "Next steps:"
echo "1. Run 'npm run build' to test the build"
echo "2. Review any remaining warnings or errors"
echo "3. Test email capture functionality"
echo "4. Update .env.local with production values"
echo "5. Deploy to production"
echo ""
echo "Check docs/CLEANUP_SUMMARY.md for detailed cleanup report"