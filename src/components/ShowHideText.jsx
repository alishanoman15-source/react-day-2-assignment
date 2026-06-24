import React, { useState } from 'react';

function ShowHideText() {
  const [show, setShow] = useState(true); // Shuru mein text visible hoga

  return (
    <div style={{ textAlign: 'center', padding: '30px', backgroundColor: '#fff', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', maxWidth: '400px', margin: '20px auto' }}>
      <h3 style={{ color: '#333', marginBottom: '15px' }}>Show/Hide Text Practice</h3>
      
      <button 
        onClick={() => setShow(!show)} 
        style={{ padding: '10px 20px', backgroundColor: '#3742fa', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', marginBottom: '15px' }}>
        {/* Button ka text bhi state ke hisaab se badlega */}
        {show ? 'Hide Secret Message' : 'Show Secret Message'}
      </button>

      {/* && Operator: Agar 'show' true hai, tabhi yeh p tag render hoga */}
      {show && (
        <p style={{ fontSize: '16px', color: '#555', padding: '15px', backgroundColor: '#f9fbfd', borderRadius: '8px', borderLeft: '4px solid #3742fa' }}>
          React is amazing! Yeh text button se control ho raha hai.
        </p>
      )}
    </div>
  );
}

export default ShowHideText;