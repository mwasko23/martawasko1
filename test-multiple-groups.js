// Test script to verify multiple groups work correctly
const testMultipleGroups = async () => {
  const testEmail = 'test@example.com';
  const baseUrl = 'http://localhost:3000';
  
  console.log('Testing multiple subscriber groups...\n');
  
  // Test 1: Subscribe to general
  console.log('1. Subscribing to general list...');
  const response1 = await fetch(`${baseUrl}/api/email/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testEmail,
      subscriberType: 'general'
    })
  });
  const result1 = await response1.json();
  console.log('Result:', result1);
  
  // Test 2: Subscribe same email to beta-tester
  console.log('\n2. Subscribing same email to beta-tester list...');
  const response2 = await fetch(`${baseUrl}/api/email/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testEmail,
      subscriberType: 'beta-tester'
    })
  });
  const result2 = await response2.json();
  console.log('Result:', result2);
  
  // Test 3: Subscribe same email to inner-circle
  console.log('\n3. Subscribing same email to inner-circle list...');
  const response3 = await fetch(`${baseUrl}/api/email/subscribe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testEmail,
      subscriberType: 'inner-circle'
    })
  });
  const result3 = await response3.json();
  console.log('Result:', result3);
  
  console.log('\n✅ Test completed! Check Supabase to verify all three entries exist.');
};

// Note: Run this after starting your dev server
console.log('Save this script and run it after applying the migration and starting your dev server.');
