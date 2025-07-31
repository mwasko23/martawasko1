const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Starting build workaround for Windows...');

// Set environment variable to disable file tracing
process.env.NEXT_PRIVATE_OUTPUT_TRACE = 'false';

// Run the build
try {
  execSync('npx next build', { 
    stdio: 'inherit',
    env: {
      ...process.env,
      NEXT_PRIVATE_OUTPUT_TRACE: 'false',
      NODE_OPTIONS: '--max-old-space-size=4096'
    }
  });
  console.log('Build completed successfully!');
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}