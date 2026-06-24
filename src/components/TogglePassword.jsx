import React, { useState } from 'react';
import '../App.css';

function TogglePassword() {
  // boolean state: true ka matlab password dikhao, false ka matlab chupao
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="premium-form-container" style={{ marginTop: '20px' }}>
      <div className="premium-pill-tag">🔒 SECURITY</div>
      <h3 className="premium-form-title">Password Field Practice</h3>
      <p className="premium-form-subtitle">Using Conditional Rendering for input type</p>
      
      <div className="form-group" style={{ position: 'relative' }}>
        {/* Ternary Operator: Agar showPassword true hai toh type="text", warna "password" */}
        <input 
          type={showPassword ? "text" : "password"} 
          placeholder="Enter your secret password" 
          className="premium-input"
          style={{ paddingRight: '70px' }} // Button ke liye jagah chhori
        />
        
        <button 
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: 'absolute',
            right: '15px',
            top: '14px',
            background: 'none',
            border: 'none',
            color: '#d4af37',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '15px'
          }}
        >
          {/* Text bhi condition ke hisaab se change hoga */}
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

export default TogglePassword;