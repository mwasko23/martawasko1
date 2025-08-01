#!/bin/bash

# Quick fix script for TypeScript and ESLint errors
cd /d/website || exit 1

echo "=== Quick Fix for TypeScript and ESLint Errors ==="
echo ""

# Step 1: Fix unescaped quotes in all TSX/JSX files
echo "Step 1: Fixing unescaped quotes in JSX..."

# Create a simple Node.js script to fix quotes
cat > fix-quotes.js << 'EOF'
const fs = require('fs');
const path = require('path');

function fixFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Fix unescaped apostrophes in JSX text
    const newContent = content.replace(/>([^<{}']*)'([^<{}']*)</g, (match, before, after) => {
      modified = true;
      return `>${before}&apos;${after}<`;
    });
    
    // Fix unescaped double quotes in JSX text
    const finalContent = newContent.replace(/>([^<{}"]*)"([^<{}"]*)</g, (match, before, after) => {
      if (!match.includes('&quot;')) {
        modified = true;
        return `>${before}&quot;${after}<`;
      }
      return match;
    });
    
    if (modified) {
      fs.writeFileSync(filePath, finalContent);
      console.log(`✅ Fixed quotes in: ${filePath}`);
    }
  } catch (err) {
    console.error(`Error processing ${filePath}: ${err.message}`);
  }
}

// Fix specific files with known quote issues
const filesToFix = [
  'app/page.tsx',
  'app/about/page.tsx',
  'app/blog/page.tsx',
  'app/contact/page.tsx',
  'app/podcast/page.tsx',
  'app/tools/page.tsx',
  'components/Header.tsx',
  'components/Footer.tsx',
  'components/EmailCapture.tsx',
  'components/EmailCaptureModal.tsx',
  'components/EmailSubscribeForm.tsx'
];

filesToFix.forEach(file => {
  if (fs.existsSync(file)) {
    fixFile(file);
  }
});

// Also fix all files in certain directories
const directories = ['app', 'components'];
directories.forEach(dir => {
  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir, { recursive: true });
    files.forEach(file => {
      const fullPath = path.join(dir, file);
      if ((file.endsWith('.tsx') || file.endsWith('.jsx')) && fs.statSync(fullPath).isFile()) {
        fixFile(fullPath);
      }
    });
  }
});
EOF

node fix-quotes.js
rm fix-quotes.js

# Step 2: Fix TypeScript errors in email components
echo ""
echo "Step 2: Fixing TypeScript errors in email components..."

cat > fix-email-types.js << 'EOF'
const fs = require('fs');

// Fix EmailSubscribeForm.tsx
const emailSubscribeFormPath = 'components/EmailSubscribeForm.tsx';
if (fs.existsSync(emailSubscribeFormPath)) {
  let content = fs.readFileSync(emailSubscribeFormPath, 'utf8');
  
  // Add React import if missing
  if (!content.includes("import React") && !content.includes("import * as React")) {
    content = "import React from 'react';\n" + content;
  }
  
  // Fix event handler types
  content = content.replace(/handleSubmit = async \(e\) =>/g, 
    'handleSubmit = async (e: React.FormEvent<HTMLFormElement>) =>');
  
  // Fix useState types
  content = content.replace(/useState\(''\)/g, "useState<string>('')");
  content = content.replace(/useState\(false\)/g, "useState<boolean>(false)");
  content = content.replace(/useState\(true\)/g, "useState<boolean>(true)");
  
  fs.writeFileSync(emailSubscribeFormPath, content);
  console.log('✅ Fixed types in EmailSubscribeForm.tsx');
}

// Fix email-service.tsx
const emailServicePath = 'lib/email-service.tsx';
if (fs.existsSync(emailServicePath)) {
  let content = fs.readFileSync(emailServicePath, 'utf8');
  
  // Add type imports
  if (!content.includes("import type")) {
    content = "import type { ReactElement } from 'react';\n" + content;
  }
  
  // Fix function parameter types
  content = content.replace(/function validateEmail\(email\)/g, 
    'function validateEmail(email: string): boolean');
  
  // Fix any types
  content = content.replace(/: any/g, ': unknown');
  
  fs.writeFileSync(emailServicePath, content);
  console.log('✅ Fixed types in email-service.tsx');
}

// Common fixes for all email components
const emailComponents = [
  'components/EmailCapture.tsx',
  'components/EmailCaptureModal.tsx',
  'components/EmailCaptureSpecial.tsx'
];

emailComponents.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    // Fix common type issues
    content = content.replace(/: any/g, ': unknown');
    content = content.replace(/useState\(\)/g, 'useState<unknown>()');
    content = content.replace(/onClick=\{(\w+)\}/g, 
      'onClick={(e: React.MouseEvent) => $1(e)}');
    
    fs.writeFileSync(file, content);
    console.log(`✅ Fixed types in ${file}`);
  }
});
EOF

node fix-email-types.js
rm fix-email-types.js

# Step 3: Run ESLint with auto-fix
echo ""
echo "Step 3: Running ESLint auto-fix..."
npm run lint -- --fix || true

# Step 4: Check remaining errors
echo ""
echo "Step 4: Checking remaining errors..."
echo ""
echo "TypeScript errors:"
npx tsc --noEmit 2>&1 | grep -E "error TS" | head -10 || echo "No TypeScript errors found!"

echo ""
echo "ESLint warnings:"
npm run lint 2>&1 | grep -E "warning" | head -10 || echo "No ESLint warnings found!"

# Step 5: Create a summary
echo ""
echo "=== Fix Summary ==="
echo ""
echo "✅ Completed:"
echo "- Fixed unescaped quotes in JSX"
echo "- Added basic TypeScript types to email components"
echo "- Ran ESLint auto-fix"
echo ""
echo "📋 Manual fixes may still be needed for:"
echo "- Complex TypeScript types (check errors above)"
echo "- Custom event handlers"
echo "- API response types"
echo "- Supabase database types"
echo ""
echo "Run 'npm run build' to test if the project builds successfully."