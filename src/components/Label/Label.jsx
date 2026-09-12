import React from 'react';
import './Label.css';

export const Label = ({ children, className = '' }) => {
  return (
    <div className={`retro-label ${className}`}>
      {children}
    </div>
  );
};
