import React from 'react';
import { portfolioData } from '../../data/portfolioData';

export const Extras = () => {
  const { hobbies, funFact } = portfolioData.extras;

  return (
    <div style={{ color: 'var(--color-text-dark)', paddingBottom: 'var(--space-6)' }}>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <div className="asset-slot" style={{ width: '64px', height: '64px', border: '2px solid var(--arcade-purple)', backgroundColor: 'var(--crt-black)', color: 'var(--arcade-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
          ⭐
        </div>
        <div>
          <h2 className="text-display" style={{ color: 'var(--crt-black)', margin: 0, fontSize: '2rem' }}>EXTRAS.EXE</h2>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--arcade-purple)', margin: 0, fontWeight: 'bold' }}>PERSONALITY MODULE</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-6)' }}>
        
        {/* Playful Scrapbook Card */}
        <div style={{ 
          backgroundColor: 'var(--color-surface)',
          padding: 'var(--space-4)',
          border: 'var(--border-medium)',
          transform: 'rotate(-2deg)',
          boxShadow: '4px 4px 0 0 rgba(0,0,0,0.1)'
        }}>
          <h3 className="text-display" style={{ fontSize: '1.2rem', marginBottom: 'var(--space-3)', color: 'var(--arcade-purple)' }}>HOBBIES & INTERESTS</h3>
          <ul style={{ paddingLeft: 'var(--space-4)', fontFamily: 'var(--font-body)', lineHeight: '1.6' }}>
            {hobbies.map((hobby, index) => (
              <li key={index} style={{ marginBottom: 'var(--space-2)' }}>{hobby}</li>
            ))}
          </ul>
        </div>

        {/* Fun Fact Badge */}
        <div style={{ 
          backgroundColor: 'var(--pixel-pink)',
          color: 'var(--warm-cream)',
          padding: 'var(--space-4)',
          border: 'var(--border-thick)',
          borderRadius: '16px',
          transform: 'rotate(1deg)',
          boxShadow: '4px 4px 0 0 rgba(0,0,0,0.2)'
        }}>
          <h3 className="text-display" style={{ fontSize: '1rem', marginBottom: 'var(--space-2)', borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: '4px' }}>FUN FACT!</h3>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', lineHeight: '1.5', fontWeight: 'bold' }}>
            "{funFact}"
          </p>
        </div>

        {/* Placeholder for future scrapbook images */}
        <div style={{
          gridColumn: '1 / -1',
          display: 'flex',
          gap: 'var(--space-4)',
          marginTop: 'var(--space-4)',
          overflowX: 'auto',
          paddingBottom: 'var(--space-4)'
        }}>
          <div className="asset-slot" style={{ minWidth: '200px', height: '150px', backgroundColor: 'var(--computer-grey)', border: 'var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>[PHOTO_01]</div>
          <div className="asset-slot" style={{ minWidth: '200px', height: '150px', backgroundColor: 'var(--computer-grey)', border: 'var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>[PHOTO_02]</div>
          <div className="asset-slot" style={{ minWidth: '200px', height: '150px', backgroundColor: 'var(--computer-grey)', border: 'var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>[ARTWORK]</div>
        </div>

      </div>
    </div>
  );
};
