import React, { useState } from 'react';
import '../App.css';

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="premium-form-container" style={{ marginTop: '20px', textAlign: 'center' }}>
      <div className="premium-pill-tag">👤 ACCOUNT UI</div>
      
      {/* Ternary Operator for Heading */}
      <h3 className="premium-form-title" style={{ marginBottom: '20px' }}>
        {isLoggedIn ? "Welcome back! You are logged in. 🎉" : "Please Log In to continue. 🛑"}
      </h3>
      
      <button 
        onClick={() => setIsLoggedIn(!isLoggedIn)} 
        className="premium-btn"
        style={{ 
          background: isLoggedIn ? 'linear-gradient(135deg, #dc2626, #b91c1c)' : 'linear-gradient(135deg, #d4af37, #aa8c2c)',
          borderColor: 'transparent' 
        }}
      >
        {/* Button text conditional */}
        {isLoggedIn ? "Log Out" : "Log In"}
      </button>
    </div>
  );
}

export default LoginStatus;