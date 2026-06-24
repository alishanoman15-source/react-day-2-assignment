import React, { useState } from 'react';

function Counter() {
  // useState ka structure: [variableName, setFunctionName] = useState(initialValue)
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', padding: '40px', backgroundColor: '#fff', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', maxWidth: '400px', margin: '20px auto' }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>Session 1: Counter App</h2>
      
      {/* Yahan hum state (count) ko show kar rahe hain */}
      <h1 style={{ fontSize: '60px', color: '#ff6600', margin: '20px 0' }}>{count}</h1>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
        {/* onClick event par hum setCount function ko call karke value update kar rahe hain */}
        <button 
          onClick={() => setCount(count + 1)} 
          style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '8px', fontSize: '18px', cursor: 'pointer' }}>
          Increase (+)
        </button>
        
        <button 
          onClick={() => setCount(count - 1)} 
          style={{ padding: '10px 20px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '8px', fontSize: '18px', cursor: 'pointer' }}>
          Decrease (-)
        </button>
      </div>
    </div>
  );
}

export default Counter;