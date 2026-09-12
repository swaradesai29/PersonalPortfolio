import React, { useState } from 'react';
import { Button } from '../../components/Button/Button';
import { portfolioData } from '../../data/portfolioData';

export const Contact = () => {
  const [status, setStatus] = useState('idle');
  const { links } = portfolioData.about;

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div style={{ color: 'var(--color-text-dark)', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
        <div className="asset-slot" style={{ width: '64px', height: '64px', border: '2px solid var(--electric-blue)', backgroundColor: 'var(--crt-black)', color: 'var(--electric-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
          📡
        </div>
        <div>
          <h2 className="text-display" style={{ color: 'var(--crt-black)', margin: 0, fontSize: '2rem' }}>SEND TRANSMISSION</h2>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--electric-blue)', margin: 0, fontWeight: 'bold' }}>SECURE COMM LINK: OPEN</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
        
        {/* Contact Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <h3 className="text-display" style={{ fontSize: '1.2rem', marginBottom: 'var(--space-2)' }}>DIRECT FREQUENCIES</h3>
          
          <a href="mailto:placeholder@email.com" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)', backgroundColor: 'var(--color-surface)', border: 'var(--border-medium)', textDecoration: 'none', color: 'inherit', fontWeight: 'bold' }}>
            <span style={{ fontSize: '1.5rem' }}>✉️</span> EMAIL
          </a>
          
          <a href={links.linkedin} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)', backgroundColor: 'var(--color-surface)', border: 'var(--border-medium)', textDecoration: 'none', color: 'inherit', fontWeight: 'bold' }}>
            <span style={{ fontSize: '1.5rem' }}>💼</span> LINKEDIN
          </a>
          
          <a href={links.github} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)', backgroundColor: 'var(--color-surface)', border: 'var(--border-medium)', textDecoration: 'none', color: 'inherit', fontWeight: 'bold' }}>
            <span style={{ fontSize: '1.5rem' }}>🐙</span> GITHUB
          </a>
        </div>

        {/* Transmission Form */}
        <div style={{ backgroundColor: 'var(--computer-grey)', padding: 'var(--space-4)', border: 'var(--border-thick)', position: 'relative' }}>
          
          {status === 'sent' ? (
            <div style={{ 
              position: 'absolute', inset: 0, backgroundColor: 'rgba(56, 232, 144, 0.95)', color: 'var(--crt-black)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
              fontFamily: 'var(--font-display)', fontSize: '1.2rem', zIndex: 10, animation: 'fadeIn 0.3s'
            }}>
              <div>
                <div style={{ fontSize: '3rem', marginBottom: 'var(--space-2)' }}>✓</div>
                TRANSMISSION RECEIVED
              </div>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div>
              <label htmlFor="name" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>RECIPIENT (YOUR NAME):</label>
              <input 
                type="text" 
                id="name" 
                required
                disabled={status === 'sending'}
                style={{ width: '100%', boxSizing: 'border-box', padding: 'var(--space-2)', border: 'var(--border-medium)', fontFamily: 'var(--font-body)', backgroundColor: 'var(--warm-cream)', outline: 'none' }} 
              />
            </div>

            <div>
              <label htmlFor="email" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>RETURN ADDRESS (EMAIL):</label>
              <input 
                type="email" 
                id="email" 
                required
                disabled={status === 'sending'}
                style={{ width: '100%', boxSizing: 'border-box', padding: 'var(--space-2)', border: 'var(--border-medium)', fontFamily: 'var(--font-body)', backgroundColor: 'var(--warm-cream)', outline: 'none' }} 
              />
            </div>

            <div>
              <label htmlFor="message" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>MESSAGE_PAYLOAD:</label>
              <textarea 
                id="message" 
                required
                rows="4"
                disabled={status === 'sending'}
                style={{ width: '100%', boxSizing: 'border-box', padding: 'var(--space-2)', border: 'var(--border-medium)', fontFamily: 'var(--font-body)', backgroundColor: 'var(--warm-cream)', resize: 'vertical', outline: 'none' }} 
              ></textarea>
            </div>

            <Button type="submit" variant="primary" disabled={status === 'sending'} style={{ backgroundColor: 'var(--electric-blue)', color: 'var(--warm-cream)', alignSelf: 'flex-start' }}>
              {status === 'sending' ? 'SENDING...' : '[ TRANSMIT MESSAGE ]'}
            </Button>
          </form>
        </div>

      </div>
    </div>
  );
};
