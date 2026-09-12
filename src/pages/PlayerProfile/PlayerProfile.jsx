import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { Button } from '../../components/Button/Button';

export const PlayerProfile = () => {
  const { about } = portfolioData;

  return (
    <div style={{ 
      color: 'var(--color-text-dark)', 
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      
      {/* Hero Header Area */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
        
        {/* Avatar Asset Slot */}
        <div style={{ 
          width: '200px', 
          height: '240px',
          flexShrink: 0
        }}>
          <div className="asset-slot" style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'var(--computer-grey)',
            border: 'var(--border-thick)',
            borderColor: 'var(--pixel-pink)',
            boxShadow: '4px 4px 0 0 rgba(0,0,0,0.2)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--space-2)'
          }}>
            <span style={{ fontSize: '2rem' }}>🖼️</span>
            <span style={{ fontSize: '0.8rem', textAlign: 'center' }}>[AVATAR_ASSET.PNG]</span>
          </div>
        </div>
        
        {/* Core Info */}
        <div style={{ flex: '1', minWidth: '250px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ marginBottom: 'var(--space-2)', fontFamily: 'var(--font-mono)', color: 'var(--pixel-pink)', fontWeight: 'bold' }}>
            PLAYER 01
          </div>
          <h2 className="text-display" style={{ fontSize: '3rem', margin: '0 0 var(--space-2) 0', color: 'var(--crt-black)', letterSpacing: '-1px' }}>
            {about.name.toUpperCase()}
          </h2>
          <div style={{ 
            display: 'inline-block', 
            backgroundColor: 'var(--pixel-pink)', 
            color: 'var(--warm-cream)', 
            padding: '4px 12px', 
            fontFamily: 'var(--font-display)',
            fontSize: '1.2rem',
            marginBottom: 'var(--space-4)',
            alignSelf: 'flex-start'
          }}>
            {about.role.toUpperCase()}
          </div>
          
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            {/* These buttons would ideally hook into the Desktop's openApp function, 
                but for now we mock them or just leave as visual CTA */}
            <Button variant="primary" style={{ backgroundColor: 'var(--pixel-pink)', color: 'var(--warm-cream)' }}>
              VIEW MISSIONS
            </Button>
            <Button variant="secondary">
              TRANSMISSION
            </Button>
          </div>
        </div>
      </div>

      {/* Content Columns */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-6)', flexGrow: 1 }}>
        
        <div style={{ 
          backgroundColor: 'var(--color-surface)', 
          padding: 'var(--space-4)', 
          border: 'var(--border-medium)',
          position: 'relative'
        }}>
          {/* Decorative tape/sticker slot */}
          <div className="asset-slot" style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', width: '60px', height: '20px', border: 'none', backgroundColor: 'rgba(255,255,255,0.5)' }}>[TAPE]</div>
          
          <h3 className="text-display" style={{ fontSize: '1.1rem', marginBottom: 'var(--space-3)', borderBottom: '2px solid var(--color-border)', paddingBottom: 'var(--space-1)' }}>
            INTRODUCTION
          </h3>
          <p style={{ lineHeight: '1.6', fontFamily: 'var(--font-body)' }}>{about.aboutText}</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div style={{ 
            backgroundColor: 'var(--color-surface)', 
            padding: 'var(--space-4)', 
            border: 'var(--border-medium)',
            borderLeft: '4px solid var(--pixel-pink)'
          }}>
            <h3 className="text-display" style={{ fontSize: '1rem', color: 'var(--pixel-pink)', marginBottom: 'var(--space-2)' }}>CURRENTLY LEARNING</h3>
            <p style={{ lineHeight: '1.5', fontFamily: 'var(--font-body)' }}>{about.learning}</p>
          </div>

          <div style={{ 
            backgroundColor: 'var(--color-surface)', 
            padding: 'var(--space-4)', 
            border: 'var(--border-medium)',
            borderLeft: '4px solid var(--electric-blue)'
          }}>
            <h3 className="text-display" style={{ fontSize: '1rem', color: 'var(--electric-blue)', marginBottom: 'var(--space-2)' }}>INTERESTS</h3>
            <p style={{ lineHeight: '1.5', fontFamily: 'var(--font-body)' }}>{about.interests}</p>
          </div>
        </div>

      </div>
    </div>
  );
};
