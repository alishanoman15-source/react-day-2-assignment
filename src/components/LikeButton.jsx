import React, { useState } from 'react';

function LikeButton() {
  // useState mein hum boolean (true/false) save kar rahe hain
  const [liked, setLiked] = useState(false);

  return (
    <div style={{ textAlign: 'center', padding: '30px', backgroundColor: '#fff', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', maxWidth: '400px', margin: '20px auto' }}>
      <h3 style={{ color: '#333', marginBottom: '15px' }}>Like Button Practice</h3>
      
      <button 
        // Click karne par purani state ka ulat (reverse) ho jayega
        onClick={() => setLiked(!liked)} 
        style={{ 
          padding: '10px 30px', 
          backgroundColor: liked ? '#ff4757' : '#f1f2f6', // Color change logic
          color: liked ? 'white' : '#333',
          border: 'none', 
          borderRadius: '25px', 
          fontSize: '18px', 
          cursor: 'pointer',
          fontWeight: 'bold',
          transition: 'all 0.3s ease'
        }}>
        {/* Text aur Icon change logic */}
        {liked ? '❤️ Liked' : '🤍 Like'}
      </button>
    </div>
  );
}

export default LikeButton;