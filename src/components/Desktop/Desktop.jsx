import React, { useState, useEffect } from 'react';
import './Desktop.css';
import { Taskbar } from '../Taskbar/Taskbar';
import { StartMenu } from '../StartMenu/StartMenu';
import { DesktopIcon } from '../DesktopIcon/DesktopIcon';
import { Window } from '../Window/Window';

// Pages
import { PlayerProfile } from '../../pages/PlayerProfile/PlayerProfile';
import { MissionSelect } from '../../pages/MissionSelect/MissionSelect';
import { SkillTree } from '../../pages/SkillTree/SkillTree';
import { QuestLog } from '../../pages/QuestLog/QuestLog';
import { Inventory } from '../../pages/Inventory/Inventory';
import { Extras } from '../../pages/Extras/Extras';
import { Contact } from '../../pages/Contact/Contact';

const appRegistry = {
  profile: { title: 'PLAYER PROFILE', component: PlayerProfile },
  missions: { title: 'MISSION SELECT', component: MissionSelect },
  skills: { title: 'SKILL TREE', component: SkillTree },
  quests: { title: 'QUEST LOG', component: QuestLog },
  inventory: { title: 'INVENTORY', component: Inventory },
  extras: { title: 'EXTRAS.EXE', component: Extras },
  contact: { title: 'TRANSMISSION', component: Contact }
};

export const Desktop = () => {
  // Initialize with Player Profile open by default
  const [openWindows, setOpenWindows] = useState([
    {
      id: 'profile',
      title: appRegistry.profile.title,
      isMinimized: false,
      zIndex: 10
    }
  ]);
  const [activeWindowId, setActiveWindowId] = useState('profile');
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [topZIndex, setTopZIndex] = useState(10);
  const [selectedIconId, setSelectedIconId] = useState(null);

  const openApp = (appId, title) => {
    setIsStartMenuOpen(false);
    
    const existing = openWindows.find(w => w.id === appId);
    if (existing) {
      if (existing.isMinimized) {
        setOpenWindows(openWindows.map(w => w.id === appId ? { ...w, isMinimized: false, zIndex: topZIndex + 1 } : w));
      } else {
        setOpenWindows(openWindows.map(w => w.id === appId ? { ...w, zIndex: topZIndex + 1 } : w));
      }
      setTopZIndex(topZIndex + 1);
      setActiveWindowId(appId);
      return;
    }

    const newWindow = {
      id: appId,
      title: title || appRegistry[appId].title,
      isMinimized: false,
      zIndex: topZIndex + 1
    };
    
    setOpenWindows([...openWindows, newWindow]);
    setTopZIndex(topZIndex + 1);
    setActiveWindowId(appId);
  };

  const closeWindow = (appId) => {
    setOpenWindows(openWindows.filter(w => w.id !== appId));
    if (activeWindowId === appId) {
      setActiveWindowId(null);
    }
  };

  const minimizeWindow = (appId) => {
    setOpenWindows(openWindows.map(w => w.id === appId ? { ...w, isMinimized: true } : w));
    if (activeWindowId === appId) {
      setActiveWindowId(null);
    }
  };

  const focusWindow = (appId) => {
    if (activeWindowId === appId) return;
    setOpenWindows(openWindows.map(w => w.id === appId ? { ...w, zIndex: topZIndex + 1 } : w));
    setTopZIndex(topZIndex + 1);
    setActiveWindowId(appId);
  };

  const handleTaskbarClick = (appId) => {
    const win = openWindows.find(w => w.id === appId);
    if (win.isMinimized) {
      openApp(appId, win.title);
    } else if (activeWindowId === appId) {
      minimizeWindow(appId);
    } else {
      focusWindow(appId);
    }
  };

  const renderWindow = (win) => {
    const AppComp = appRegistry[win.id]?.component;
    if (!AppComp) return null;

    return (
      <Window
        key={win.id}
        id={win.id}
        title={win.title}
        isActive={activeWindowId === win.id}
        isMinimized={win.isMinimized}
        zIndex={win.zIndex}
        onClose={() => closeWindow(win.id)}
        onMinimize={() => minimizeWindow(win.id)}
        onFocus={() => focusWindow(win.id)}
        defaultWidth={win.id === 'profile' ? 700 : undefined}
        defaultHeight={win.id === 'profile' ? 550 : undefined}
      >
        <AppComp />
      </Window>
    );
  };

  const handleDesktopClick = (e) => {
    if (e.target.classList.contains('desktop-grid') || e.target.classList.contains('desktop-background')) {
      setSelectedIconId(null);
    }
  };

  return (
    <div className="desktop surface-crt">
      <div className="desktop-background" onClick={handleDesktopClick}>
        {/* Placeholder for custom desktop wallpaper elements / scrapbook stickers */}
        <div className="asset-slot sticker-slot sticker-1" title="Asset Slot: Sticker 1"></div>
        <div className="asset-slot sticker-slot sticker-2" title="Asset Slot: Sticker 2"></div>
      </div>
      
      <div className="desktop-grid" onClick={handleDesktopClick}>
        {Object.entries(appRegistry).map(([id, app]) => (
          <DesktopIcon 
            key={id}
            id={id} 
            label={app.title} 
            symbol={getSymbolForId(id)} 
            isSelected={selectedIconId === id}
            onSelect={() => setSelectedIconId(id)}
            onOpen={() => openApp(id)} 
          />
        ))}
      </div>

      <div className="desktop-windows-area">
        {openWindows.map(win => renderWindow(win))}
      </div>

      {isStartMenuOpen && (
        <StartMenu 
          onAppSelect={openApp} 
          closeMenu={() => setIsStartMenuOpen(false)} 
        />
      )}

      <Taskbar 
        openWindows={openWindows}
        activeWindowId={activeWindowId}
        onWindowClick={handleTaskbarClick}
        onStartClick={() => setIsStartMenuOpen(!isStartMenuOpen)}
      />
    </div>
  );
};

function getSymbolForId(id) {
  // Using shortcodes instead of emoji to act as temporary visual placeholders 
  // until actual icon assets are loaded.
  const map = {
    profile: 'ID',
    missions: 'LVL',
    skills: 'NODE',
    quests: 'LOG',
    inventory: 'INV',
    extras: 'EXT',
    contact: 'MSG'
  };
  return map[id] || 'SYS';
}
