import React from 'react';
import { portfolioData } from '../../data/portfolioData';

export const QuestLog = () => {
  const { experience } = portfolioData;

  const activeQuests = experience.filter(e => e.status !== 'Completed');
  const completedQuests = experience.filter(e => e.status === 'Completed');

  const renderQuest = (exp, index, type) => (
    <div key={exp.id} style={{ 
      display: 'flex',
      gap: 'var(--space-4)',
      marginBottom: 'var(--space-4)',
      opacity: type === 'completed' ? 0.8 : 1
    }}>
      <div style={{ 
        width: '40px', 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <div className="asset-slot" style={{ 
          width: '32px', 
          height: '32px', 
          backgroundColor: type === 'active' ? 'var(--y2k-yellow)' : 'var(--computer-grey)',
          border: '2px solid var(--crt-black)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          color: type === 'active' ? 'var(--crt-black)' : 'var(--color-text-muted)'
        }}>
          {type === 'active' ? '!' : '✓'}
        </div>
        {index !== (type === 'active' ? activeQuests.length : completedQuests.length) - 1 && (
          <div style={{ width: '2px', flexGrow: 1, backgroundColor: 'var(--color-border)', margin: '4px 0' }}></div>
        )}
      </div>

      <div style={{ 
        flex: 1,
        backgroundColor: 'var(--color-surface)',
        border: 'var(--border-medium)',
        padding: 'var(--space-4)',
        boxShadow: '2px 2px 0 0 rgba(0,0,0,0.1)',
        position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: '16px', right: '16px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 'bold' }}>
          {exp.date}
        </div>
        <h3 className="text-display" style={{ fontSize: '1.2rem', marginBottom: '4px', color: 'var(--crt-black)' }}>{exp.title}</h3>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: type === 'active' ? 'var(--y2k-yellow)' : 'var(--color-primary)', fontWeight: 'bold', marginBottom: 'var(--space-3)' }}>
          [ {type === 'active' ? 'CURRENT QUEST' : 'QUEST COMPLETE'} ]
        </p>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', lineHeight: '1.5' }}>{exp.description}</p>
      </div>
    </div>
  );

  return (
    <div style={{ color: 'var(--color-text-dark)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <div className="asset-slot" style={{ width: '64px', height: '64px', border: '2px solid var(--y2k-yellow)', backgroundColor: 'var(--crt-black)', color: 'var(--y2k-yellow)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
          📜
        </div>
        <div>
          <h2 className="text-display" style={{ color: 'var(--crt-black)', margin: 0, fontSize: '2rem' }}>QUEST JOURNAL</h2>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--y2k-yellow)', margin: 0, fontWeight: 'bold' }}>EDUCATION & EXPERIENCE LOG</p>
        </div>
      </div>
      
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h3 className="text-display" style={{ fontSize: '1.1rem', backgroundColor: 'var(--y2k-yellow)', color: 'var(--crt-black)', padding: '4px 12px', display: 'inline-block', marginBottom: 'var(--space-4)' }}>
          ACTIVE QUESTS (EDUCATION/CURRENT)
        </h3>
        {activeQuests.length > 0 ? activeQuests.map((exp, i) => renderQuest(exp, i, 'active')) : (
          <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', fontStyle: 'italic', paddingLeft: 'var(--space-6)' }}>No active quests.</p>
        )}
      </div>

      <div>
        <h3 className="text-display" style={{ fontSize: '1.1rem', backgroundColor: 'var(--computer-grey)', color: 'var(--crt-black)', padding: '4px 12px', display: 'inline-block', marginBottom: 'var(--space-4)' }}>
          COMPLETED QUESTS (PAST EXPERIENCE)
        </h3>
        {completedQuests.length > 0 ? completedQuests.map((exp, i) => renderQuest(exp, i, 'completed')) : (
          <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', fontStyle: 'italic', paddingLeft: 'var(--space-6)' }}>No completed quests yet.</p>
        )}
      </div>
    </div>
  );
};
