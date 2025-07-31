'use client'

export default function TestButton() {
  return (
    <button 
      onClick={() => {
        console.log('Test button clicked!');
        alert('Test button works!');
      }}
      style={{
        backgroundColor: '#fb923c',
        color: 'white',
        padding: '12px 24px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '16px'
      }}
    >
      Test Button - Click Me!
    </button>
  );
}