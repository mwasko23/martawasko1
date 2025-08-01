// Diagnostic script to check what's happening with email subscriptions
// Run this in your project directory: node diagnose-subscriptions.js

const diagnosticTests = async () => {
  console.log('=== Email Subscription Diagnostic ===\n');
  
  const testEmail = 'test-diagnostic@example.com';
  const baseUrl = 'http://localhost:3000';
  
  // Test 1: Check current database state
  console.log('1. Testing subscription flow...\n');
  
  // Array of subscription attempts
  const subscriptions = [
    { type: 'general', delay: 0 },
    { type: 'beta-tester', delay: 1000 },
    { type: 'inner-circle', delay: 2000 }
  ];
  
  for (const sub of subscriptions) {
    // Add delay between requests to avoid race conditions
    await new Promise(resolve => setTimeout(resolve, sub.delay));
    
    console.log(`Attempting to subscribe to ${sub.type}...`);
    
    try {
      const response = await fetch(`${baseUrl}/api/email/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: testEmail,
          subscriberType: sub.type,
          source: 'diagnostic-test',
          tags: ['test'],
          sendWelcome: false  // Don't send emails during testing
        })
      });
      
      const result = await response.json();
      console.log(`Response for ${sub.type}:`, result);
      console.log(`Status: ${response.status}\n`);
      
      if (!response.ok) {
        console.error(`❌ Failed to subscribe to ${sub.type}:`, result.error || result.message);
      }
    } catch (error) {
      console.error(`❌ Error subscribing to ${sub.type}:`, error.message);
    }
  }
  
  console.log('\n=== Diagnostic Summary ===');
  console.log('Check your Supabase dashboard for:');
  console.log(`1. How many records exist for email: ${testEmail}`);
  console.log('2. What subscriber_types are present');
  console.log('3. Any error messages in the response above');
  
  // Additional check for the email service
  console.log('\n=== Checking Email Service Configuration ===');
  console.log('Make sure your email-service.tsx has been updated with the new code');
  console.log('that checks for email+subscriber_type combination, not just email');
};

// Check if running in Node.js environment
if (typeof window === 'undefined') {
  // We're in Node.js, but fetch might not be available
  const https = require('https');
  const http = require('http');
  
  // Simple fetch polyfill for Node.js
  global.fetch = (url, options = {}) => {
    return new Promise((resolve, reject) => {
      const urlObj = new URL(url);
      const protocol = urlObj.protocol === 'https:' ? https : http;
      
      const req = protocol.request(urlObj, {
        method: options.method || 'GET',
        headers: options.headers || {}
      }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          resolve({
            ok: res.statusCode >= 200 && res.statusCode < 300,
            status: res.statusCode,
            json: () => Promise.resolve(JSON.parse(data))
          });
        });
      });
      
      req.on('error', reject);
      
      if (options.body) {
        req.write(options.body);
      }
      req.end();
    });
  };
  
  // Run the diagnostic
  diagnosticTests().catch(console.error);
} else {
  console.log('Run this script with Node.js: node diagnose-subscriptions.js');
}