import React, { useState, useEffect } from 'react';
import './Taskbar.css';
import { Button } from '../Button/Button';

export const Taskbar = ({ openWindows, activeWindowId, onWindowClick, onStartClick }) => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="taskbar">
      <div className="taskbar-start">
        <Button 
          variant="accent" 
          className="start-btn"
          onClick={onStartClick}
        >
          SWARA.EXE
        </Button>
      </div>

      <div className="taskbar-windows">
        {openWindows.map(win => (
          <button 
            key={win.id} 
            className={`taskbar-window-btn ${win.id === activeWindowId && !win.isMinimized ? 'active' : ''}`}
            onClick={() => onWindowClick(win.id)}
          >
            <span className="taskbar-icon">■</span> {win.title}
          </button>
        ))}
      </div>

      <div className="taskbar-tray">
        <span className="tray-player">P1</span>
        <span className="tray-status">ON</span>
        <span className="tray-time">{time}</span>
      </div>
    </div>
  );
};
