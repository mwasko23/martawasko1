#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('Starting Windows-compatible build process...');

// Set environment variables for Windows
process.env.NODE_ENV = 'production';

// Temporary workaround: Create junction points instead of dealing with symlinks
const apiDir = path.join(__dirname, '..', 'app', 'api');

// Function to find all route.ts files
function findRouteFiles(dir, files = []) {
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      findRouteFiles(fullPath, files);
    } else if (item === 'route.ts' || item === 'route.js') {
      files.push(fullPath);
    }
  }
  
  return files;
}

// Verify all route files exist and are not directories
console.log('Verifying route files...');
const routeFiles = findRouteFiles(apiDir);

for (const file of routeFiles) {
  const stat = fs.statSync(file);
  if (!stat.isFile()) {
    console.error(`Error: ${file} is not a regular file!`);
    process.exit(1);
  }
  console.log(`✓ Verified: ${path.relative(process.cwd(), file)}`);
}

// Run the actual Next.js build
console.log('\nRunning Next.js build...');

const buildProcess = spawn('node', [
  path.join(__dirname, '..', 'node_modules', 'next', 'dist', 'bin', 'next'),
  'build'
], {
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    // Disable some problematic features on Windows
    NEXT_TELEMETRY_DISABLED: '1',
  }
});

buildProcess.on('error', (error) => {
  console.error('Build process error:', error);
  process.exit(1);
});

buildProcess.on('exit', (code) => {
  if (code === 0) {
    console.log('\n✅ Build completed successfully!');
  } else {
    console.error(`\n❌ Build failed with code ${code}`);
  }
  process.exit(code);
});