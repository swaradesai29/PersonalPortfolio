import React from 'react';
import './StartMenu.css';

export const StartMenu = ({ onAppSelect, closeMenu }) => {
  const apps = [
    { id: 'profile', title: 'PLAYER PROFILE', icon: '👤' },
    { id: 'missions', title: 'MISSION SELECT', icon: '🎮' },
    { id: 'skills', title: 'SKILL TREE', icon: '🌳' },
    { id: 'quests', title: 'QUEST LOG', icon: '📜' },
    { id: 'inventory', title: 'INVENTORY', icon: '🎒' },
    { id: 'extras', title: 'EXTRAS.EXE', icon: '⭐' },
    { id: 'contact', title: 'SEND TRANSMISSION', icon: '📡' },
  ];

  return (
    <>
      <div className="start-menu-overlay" onClick={closeMenu}></div>
      <div className="start-menu">
        <div className="start-menu-sidebar">
          <span className="sidebar-text">SWARA.EXE</span>
        </div>
        <div className="start-menu-items">
          {apps.map(app => (
            <div 
              key={app.id} 
              className="start-menu-item"
              onClick={() => {
                onAppSelect(app.id, app.title);
                closeMenu();
              }}
            >
              <span className="start-menu-item-icon">{app.icon}</span>
              <span className="start-menu-item-text">{app.title}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
