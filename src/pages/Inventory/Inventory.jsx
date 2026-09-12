import React from 'react';
import { portfolioData } from '../../data/portfolioData';

export const Inventory = () => {
  const { links } = portfolioData.about;

  return (
    <div style={{ color: 'var(--color-text-dark)', height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <div className="asset-slot" style={{ width: '64px', height: '64px', border: '2px solid var(--electric-blue)', backgroundColor: 'var(--crt-black)', color: 'var(--electric-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
          🎒
        </div>
        <div>
          <h2 className="text-display" style={{ color: 'var(--crt-black)', margin: 0, fontSize: '2rem' }}>INVENTORY</h2>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--electric-blue)', margin: 0, fontWeight: 'bold' }}>KEY ITEMS & LINKS</p>
        </div>
      </div>
      
      <div style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.5)', 
        padding: 'var(--space-4)', 
        border: 'var(--border-thick)', 
        borderColor: 'var(--electric-blue)',
        flexGrow: 1
      }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 'var(--space-4)' }}>
          
          <a href="#" className="inventory-item">
            <div className="asset-slot item-icon">📄</div>
            <div className="item-details">
              <div className="item-name">RESUME.PDF</div>
              <div className="item-desc">Equip to view full stats</div>
            </div>
          </a>

          <a href={links.github} target="_blank" rel="noreferrer" className="inventory-item">
            <div className="asset-slot item-icon">🐙</div>
            <div className="item-details">
              <div className="item-name">GITHUB</div>
              <div className="item-desc">Source code repository</div>
            </div>
          </a>

          <a href={links.linkedin} target="_blank" rel="noreferrer" className="inventory-item">
            <div className="asset-slot item-icon">💼</div>
            <div className="item-details">
              <div className="item-name">LINKEDIN</div>
              <div className="item-desc">Professional network</div>
            </div>
          </a>

        </div>
      </div>

      <style>{`
        .inventory-item {
          display: flex;
          flex-direction: column;
          background-color: var(--warm-cream);
          border: var(--border-medium);
          text-decoration: none;
          color: inherit;
          transition: transform 0.1s, box-shadow 0.1s;
          box-shadow: 4px 4px 0 0 rgba(0,0,0,0.15);
        }
        .inventory-item:hover {
          transform: translateY(-4px);
          box-shadow: 6px 6px 0 0 rgba(0,0,0,0.2);
          border-color: var(--electric-blue);
        }
        .inventory-item:active {
          transform: translateY(2px);
          box-shadow: 2px 2px 0 0 rgba(0,0,0,0.1);
        }
        .item-icon {
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          background-color: var(--color-surface);
          border-bottom: 1px solid var(--color-border);
        }
        .item-details {
          padding: var(--space-3);
          text-align: center;
        }
        .item-name {
          font-family: var(--font-display);
          font-size: 1.1rem;
          margin-bottom: 4px;
          color: var(--crt-black);
        }
        .item-desc {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--color-text-muted);
        }
      `}</style>
    </div>
  );
};
