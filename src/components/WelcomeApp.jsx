import React, { useState } from 'react';

function WelcomeApp() {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  // Form submit hone par yeh function chalega
  const handleFormSubmit = (e) => {
    e.preventDefault(); // Yeh page ko refresh hone se rokta hai
    setSubmittedName(name); // Input wale naam ko display state mein save kiya
  };

  return (
    <div className="exercise-card" style={{ maxWidth: '450px', margin: '20px auto', textAlign: 'center' }}>
      <h3 className="card-heading">Welcome App</h3>
      
      <form onSubmit={handleFormSubmit}>
        <input 
          type="text" 
          placeholder="Enter your name" 
          value={name}
          className="input-field"
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
          Submit Name
        </button>
      </form>

      {/* Conditional Rendering: Agar naam submit hua hai, tabhi welcome message dikhao */}
      {submittedName && (
        <h4 className="success-text animate-fade-in">
          Welcome, {submittedName}! 🎉
        </h4>
      )}
    </div>
  );
}

export default WelcomeApp;