import React, { useState } from 'react';
import { BootSequence } from './components/BootSequence/BootSequence';
import { Desktop } from './components/Desktop/Desktop';

function App() {
  const [appState, setAppState] = useState('BOOTING'); 
  // 'BOOTING' -> 'DESKTOP'

  // Developer helper to reset boot sequence
  const resetBoot = () => {
    localStorage.removeItem('swaraExeVisited');
    setAppState('BOOTING');
  };

  if (appState === 'BOOTING') {
    return <BootSequence onComplete={() => setAppState('DESKTOP')} />;
  }

  return (
    <>
      <Desktop />
      {/* Dev-only helper, remove or hide in production */}
      {import.meta.env.DEV && (
        <button 
          onClick={resetBoot}
          style={{
            position: 'absolute', top: 0, right: 0, zIndex: 9999,
            padding: '2px 4px', fontSize: '10px', background: 'red', color: 'white',
            border: 'none', cursor: 'pointer', opacity: 0.5
          }}
        >
          Reset Boot
        </button>
      )}
    </>
  );
}

export default App;
