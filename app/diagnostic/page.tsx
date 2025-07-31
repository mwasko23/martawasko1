"use client";

export default function DiagnosticPage() {
  return (
    <div style={{ 
      padding: '50px', 
      backgroundColor: '#0f172a', 
      color: 'white', 
      minHeight: '100vh',
      fontFamily: 'monospace'
    }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '20px', color: '#fb923c' }}>
        🔧 Diagnostic Page
      </h1>
      <div style={{ 
        backgroundColor: '#1e293b', 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h2 style={{ color: '#94a3b8', marginBottom: '10px' }}>Route Test Results:</h2>
        <p>✅ If you can see this, basic routing works!</p>
        <p>📅 Generated at: {new Date().toLocaleString()}</p>
        <p>📍 Current path: /diagnostic</p>
      </div>
      
      <div style={{ 
        backgroundColor: '#1e293b', 
        padding: '20px', 
        borderRadius: '8px'
      }}>
        <h2 style={{ color: '#94a3b8', marginBottom: '10px' }}>Available Routes:</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '10px' }}>
            <a href="/practice-being-happy" style={{ color: '#fb923c' }}>
              /practice-being-happy
            </a> - Main happiness guide
          </li>
          <li style={{ marginBottom: '10px' }}>
            <a href="/practice-being-happy/step-1" style={{ color: '#fb923c' }}>
              /practice-being-happy/step-1
            </a> - Step 1
          </li>
          <li style={{ marginBottom: '10px' }}>
            <a href="/happiness-guide" style={{ color: '#fb923c' }}>
              /happiness-guide
            </a> - Alternative test route
          </li>
          <li style={{ marginBottom: '10px' }}>
            <a href="/test" style={{ color: '#fb923c' }}>
              /test
            </a> - Simple test page
          </li>
        </ul>
      </div>
    </div>
  );
}