import React from 'react';
import './Panel.css';

export const Panel = ({ children, variant = 'window', title, className = '' }) => {
  return (
    <div className={`retro-panel retro-panel-${variant} ${className}`}>
      {title && (
        <div className="retro-panel-header">
          <span className="retro-panel-title">{title}</span>
        </div>
      )}
      <div className="retro-panel-content">
        {children}
      </div>
    </div>
  );
};
