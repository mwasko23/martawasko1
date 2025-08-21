#!/bin/bash
# Comprehensive Fix and Deploy Script

echo "========================================="
echo "Fixing TypeScript Errors and Deploying"
echo "========================================="
echo ""

# Color codes for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if we're in the website directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}Error: Not in the website directory${NC}"
    echo "Please navigate to D:\website and run this script"
    exit 1
fi

echo -e "${YELLOW}Step 1: Checking for uncommitted changes...${NC}"
git status --porcelain

echo ""
echo -e "${YELLOW}Step 2: Running local TypeScript check...${NC}"
npm run type-check

if [ $? -ne 0 ]; then
    echo -e "${RED}TypeScript errors detected. Please fix them before deploying.${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}✓ TypeScript check passed${NC}"

echo ""
echo -e "${YELLOW}Step 3: Building locally to verify...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}Build failed. Please check the errors above.${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}✓ Local build successful${NC}"

echo ""
echo -e "${YELLOW}Step 4: Adding all changes to git...${NC}"
git add -A

echo ""
echo -e "${YELLOW}Step 5: Committing fixes...${NC}"
git commit -m "Fix: TypeScript errors in EmailCaptureModal and contact route
- Fixed onClose function signature in EmailCaptureModal
- Updated Zod error handling from .errors to .issues
- Changed modal API endpoint from /api/waitlist to /api/subscribe"

echo ""
echo -e "${YELLOW}Step 6: Pushing to main branch...${NC}"
git push origin main

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}=========================================${NC}"
    echo -e "${GREEN}SUCCESS! All fixes have been deployed${NC}"
    echo -e "${GREEN}=========================================${NC}"
    echo ""
    echo "Vercel will automatically build and deploy your changes."
    echo "Monitor deployment at: https://vercel.com/dashboard"
    echo ""
else
    echo -e "${RED}Failed to push. Please check your git credentials.${NC}"
    exit 1
fi
