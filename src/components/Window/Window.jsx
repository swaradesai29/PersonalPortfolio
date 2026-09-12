import React, { useState, useEffect, useRef } from 'react';
import './Window.css';

export const Window = ({ 
  id, title, isActive, isMinimized, zIndex, 
  onClose, onMinimize, onFocus, 
  children, defaultWidth = 600, defaultHeight = 400 
}) => {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, currentX: 0, currentY: 0 });

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      const offset = (zIndex % 10) * 30;
      setPosition({ x: 50 + offset, y: 50 + offset });
    }
  }, [zIndex, isMobile]);

  const handleMouseDown = (e) => {
    if (isMobile) return;
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      currentX: position.x,
      currentY: position.y
    };
    onFocus();
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setPosition({
      x: dragRef.current.currentX + dx,
      y: dragRef.current.currentY + dy
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  if (isMinimized) return null;

  const style = isMobile ? {
    zIndex,
    width: '100%',
    height: 'calc(100% - 48px)', 
    top: 0,
    left: 0
  } : {
    zIndex,
    width: defaultWidth,
    height: defaultHeight,
    transform: `translate(${position.x}px, ${position.y}px)`
  };

  // Determine dynamic titlebar color based on ID
  const getThemeColor = () => {
    const colors = {
      profile: 'var(--pixel-pink)',
      missions: 'var(--arcade-purple)',
      skills: 'var(--pixel-green)',
      quests: 'var(--y2k-yellow)',
      inventory: 'var(--electric-blue)',
      extras: 'var(--pixel-pink)',
      contact: 'var(--electric-blue)'
    };
    return colors[id] || 'var(--color-primary)';
  };

  const themeColor = isActive ? getThemeColor() : 'var(--computer-grey)';
  const textColor = isActive ? 'var(--crt-black)' : 'var(--color-text-dark)';

  return (
    <div 
      className={`window ${isActive ? 'window-active' : ''} ${isMobile ? 'window-mobile' : ''}`} 
      style={style}
      onMouseDown={onFocus}
    >
      <div 
        className="window-titlebar" 
        onMouseDown={handleMouseDown}
        style={{ cursor: isMobile ? 'default' : 'move', backgroundColor: themeColor, color: textColor }}
      >
        <div className="window-title">
          <span style={{marginRight: '8px', opacity: isActive ? 1 : 0.5}}>
            [{id === 'profile' ? '01' : id === 'missions' ? '02' : id === 'skills' ? '03' : '>>'}]
          </span>
          {title}.EXE
        </div>
        <div className="window-controls">
          <button className="window-btn minimize-btn" onClick={(e) => { e.stopPropagation(); onMinimize(); }}>_</button>
          <button className="window-btn close-btn" onClick={(e) => { e.stopPropagation(); onClose(); }}>X</button>
        </div>
      </div>
      <div className="window-content" style={{ borderTop: `4px solid ${isActive ? themeColor : 'transparent'}` }}>
        {children}
      </div>
    </div>
  );
};
