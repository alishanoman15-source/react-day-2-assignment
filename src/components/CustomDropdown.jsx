import React, { useState, useRef, useEffect } from 'react';
import '../App.css';

function CustomDropdown({ value, onChange, options, label, error }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle option selection
  const handleSelect = (optionValue) => {
    onChange({ target: { value: optionValue } });
    setIsOpen(false);
  };

  // Get the display label for selected value
  const selectedLabel = options.find(opt => opt.value === value)?.label || label;

  return (
    <div className="custom-dropdown-wrapper" ref={dropdownRef}>
      <label className="premium-label">{label}</label>
      
      <div className={`custom-dropdown-trigger ${error ? 'input-error' : ''} ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        <span className={`dropdown-label ${!value ? 'placeholder' : ''}`}>
          {value ? selectedLabel : label}
        </span>
        <span className="dropdown-arrow">▼</span>
      </div>

      {isOpen && (
        <div className="custom-dropdown-menu">
          {options.map((option) => (
            <div
              key={option.value}
              className={`custom-dropdown-option ${value === option.value ? 'selected' : ''}`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
              {value === option.value && <span className="checkmark">✓</span>}
            </div>
          ))}
        </div>
      )}

      {error && <span className="error-message">{error}</span>}
    </div>
  );
}

export default CustomDropdown;
