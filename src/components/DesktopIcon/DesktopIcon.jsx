import React from 'react';
import './DesktopIcon.css';

export const DesktopIcon = ({ id, label, symbol, isSelected, onSelect, onOpen }) => {
  
  const handleClick = (e) => {
    e.stopPropagation();
    if (isSelected) {
      onOpen();
    } else {
      onSelect();
    }
  };

  const handleDoubleClick = (e) => {
    e.stopPropagation();
    onOpen();
  };

  return (
    <div 
      className={`desktop-icon ${isSelected ? 'selected' : ''}`} 
      onClick={handleClick} 
      onDoubleClick={handleDoubleClick}
      tabIndex="0" 
      onKeyDown={(e) => { if(e.key === 'Enter') onOpen(); }}
    >
      <div className="desktop-icon-cartridge">
        {/* This asset-slot will be replaced with actual image tags /public/assets/icons/ */}
        <div className="asset-slot icon-asset-slot" title={`Asset: /public/assets/icons/${id}.png`}>
          {symbol}
        </div>
      </div>
      <div className="desktop-icon-label">
        <div className="label-text">
          {label.split(' ').map((word, i) => (
            <div key={i}>{word}</div>
          ))}
        </div>
      </div>
    </div>
  );
};
