import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '../Button/Button';
import { Label } from '../Label/Label';
import './BootSequence.css';

export const BootSequence = ({ onComplete }) => {
  const [stage, setStage] = useState(0); 
  // 0: init, 1: systems check, 2: welcome screen
  
  useEffect(() => {
    // Check local storage for returning user
    let visited = false;
    try {
      visited = localStorage.getItem('swaraExeVisited') === 'true';
    } catch(e) {}

    if (visited) {
      setStage(2); // Skip straight to welcome screen
      return;
    }

    // Normal boot sequence timing (total ~3.6s to welcome)
    const t1 = setTimeout(() => setStage(1), 800);
    const t2 = setTimeout(() => setStage(2), 3600);

    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleSkip = useCallback(() => {
    setStage(2);
  }, []);

  const handleEnter = () => {
    try {
      localStorage.setItem('swaraExeVisited', 'true');
    } catch(e) {}
    onComplete();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && stage < 2) {
        handleSkip();
      } else if ((e.key === 'Enter' || e.key === ' ') && stage === 2) {
        handleEnter();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stage, handleSkip]);

  return (
    <div className="surface-crt boot-container">
      {stage < 2 && (
        <div className="skip-hint" onClick={handleSkip}>
          [ PRESS ESC OR CLICK TO SKIP ]
        </div>
      )}

      <div className="boot-content">
        {stage === 0 && (
          <div className="boot-stage">
            <h1 className="text-display blink-text" style={{ color: 'var(--color-primary)' }}>SWARA SYSTEMS</h1>
            <p className="terminal-text">INITIALIZING<span className="blink-text">_</span></p>
          </div>
        )}

        {stage === 1 && (
          <div className="boot-stage">
            <h1 className="text-display" style={{ color: 'var(--color-secondary)' }}>SWARA.EXE</h1>
            <p className="terminal-text">PERSONAL OPERATING SYSTEM</p>
            <br/>
            <p className="terminal-text">SYSTEM CHECK:</p>
            <ul className="sys-checks">
              <li>DISPLAY ............ <span className="status-ok">OK</span></li>
              <li style={{animationDelay: '0.4s'}}>MEMORY ............. <span className="status-ok">OK</span></li>
              <li style={{animationDelay: '0.8s'}}>CREATIVITY ......... <span className="status-ok">OK</span></li>
              <li style={{animationDelay: '1.2s'}}>PORTFOLIO .......... <span className="status-ok">OK</span></li>
              <li style={{animationDelay: '1.6s'}}>CHAOS .............. <span className="status-ok">OK</span></li>
            </ul>
            <br/>
            <p className="terminal-text blink-text" style={{animationDelay: '2.0s', opacity: 0, animation: 'fadeInBlink 0.1s forwards 2.0s'}}>LOADING PERSONALITY MODULES...</p>
          </div>
        )}

        {stage === 2 && (
          <div className="boot-welcome">
            <h1 className="text-display" style={{ color: 'var(--color-accent)', fontSize: '3rem', marginBottom: 'var(--space-2)' }}>SWARA.EXE</h1>
            <p className="terminal-text" style={{ marginBottom: 'var(--space-6)' }}>PERSONAL PORTFOLIO SYSTEM</p>
            
            <div style={{ marginBottom: 'var(--space-8)' }}>
              <Label className="blink-text" style={{ padding: 'var(--space-2) var(--space-4)', fontSize: '1rem' }}>SYSTEM ONLINE</Label>
            </div>

            <p className="terminal-text" style={{ marginBottom: 'var(--space-4)', color: 'var(--color-primary)' }}>PLAYER 01</p>
            
            <Button variant="primary" onClick={handleEnter} className="enter-btn">
              [ ENTER SWARA.EXE ]
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
