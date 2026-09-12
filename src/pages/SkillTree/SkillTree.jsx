import React from 'react';
import { portfolioData } from '../../data/portfolioData';

export const SkillTree = () => {
  const { skills } = portfolioData;

  const renderSkillGroup = (title, items, color) => (
    <div style={{
      backgroundColor: 'var(--color-surface)',
      border: `2px solid ${color}`,
      padding: 'var(--space-4)',
      marginBottom: 'var(--space-4)',
      position: 'relative'
    }}>
      <h3 className="text-display" style={{
        position: 'absolute',
        top: '-12px',
        left: '16px',
        backgroundColor: color,
        color: 'var(--warm-cream)',
        padding: '2px 8px',
        fontSize: '0.85rem',
        margin: 0
      }}>
        {title}
      </h3>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
        {items.map(skill => (
          <div key={skill} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'var(--color-surface-light)',
            padding: '4px 12px',
            border: '1px solid var(--color-border)',
            boxShadow: '2px 2px 0 0 rgba(0,0,0,0.1)',
            fontWeight: 'bold',
            fontSize: '0.9rem'
          }}>
            <div className="asset-slot" style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: color }}></div>
            {skill}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ color: 'var(--color-text-dark)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <div className="asset-slot" style={{ width: '64px', height: '64px', border: '2px solid var(--pixel-green)', backgroundColor: 'var(--crt-black)', color: 'var(--pixel-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
          🌳
        </div>
        <div>
          <h2 className="text-display" style={{ color: 'var(--crt-black)', margin: 0, fontSize: '2rem' }}>SKILL COLLECTION</h2>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--pixel-green)', margin: 0, fontWeight: 'bold' }}>ACQUIRED ABILITIES & TECH</p>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-4)' }}>
        {skills.web && renderSkillGroup('WEB DEVELOPMENT', skills.web, 'var(--pixel-pink)')}
        {skills.programming && renderSkillGroup('CORE PROGRAMMING', skills.programming, 'var(--electric-blue)')}
        {skills.tools && renderSkillGroup('TOOLS & ENVIRONMENTS', skills.tools, 'var(--arcade-purple)')}
      </div>
    </div>
  );
};
