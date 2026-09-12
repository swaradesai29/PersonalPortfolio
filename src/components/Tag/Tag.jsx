import React from 'react';
import './Tag.css';

export const Tag = ({ children, variant = 'default', className = '' }) => {
  return (
    <span className={`retro-tag retro-tag-${variant} ${className}`}>
      {children}
    </span>
  );
};
