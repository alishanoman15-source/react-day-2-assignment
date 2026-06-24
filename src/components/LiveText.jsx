import React, { useState } from 'react';

function LiveText() {
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="exercise-card" style={{ maxWidth: '450px', margin: '20px auto', textAlign: 'center' }}>
      <h3 className="card-heading"> Input Listener</h3>
      
      {/* onChange event har ek character type hone par state ko update karega */}
      <input 
        type="text" 
        placeholder="Type something..." 
        value={inputValue}
        className="input-field"
        onChange={(e) => setInputValue(e.target.value)} 
      />
      
      <p className="output-text">
        Live Text Output: <strong>{inputValue || '...'}</strong>
      </p>
    </div>
  );
}

export default LiveText;