import React from 'react';
import './Button.css';

export const Button = ({ children, variant = 'primary', onClick, disabled, className = '' }) => {
  return (
    <button 
      className={`retro-btn retro-btn-${variant} ${className}`} 
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
