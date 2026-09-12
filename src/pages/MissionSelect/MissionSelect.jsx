import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { Tag } from '../../components/Tag/Tag';
import { Button } from '../../components/Button/Button';

export const MissionSelect = () => {
  const { projects } = portfolioData;
  const [selectedId, setSelectedId] = useState(projects[0]?.id || null);

  const selectedMission = projects.find(p => p.id === selectedId);

  return (
    <div style={{ color: 'var(--color-text-dark)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      
      <div style={{ display: 'flex', gap: 'var(--space-6)', flexGrow: 1, flexWrap: 'wrap' }}>
        
        {/* Mission List (Sidebar) */}
        <div style={{ flex: '1', minWidth: '200px', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', borderRight: 'var(--border-thick)', paddingRight: 'var(--space-4)' }}>
          <h2 className="text-display" style={{ marginBottom: 'var(--space-4)', color: 'var(--arcade-purple)' }}>MISSIONS</h2>
          
          {projects.map((project, index) => (
            <button 
              key={project.id}
              onClick={() => setSelectedId(project.id)}
              style={{
                textAlign: 'left',
                padding: 'var(--space-3)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.9rem',
                border: 'var(--border-medium)',
                backgroundColor: selectedId === project.id ? 'var(--arcade-purple)' : 'var(--color-surface)',
                color: selectedId === project.id ? 'var(--warm-cream)' : 'var(--color-text-dark)',
                cursor: 'pointer',
                boxShadow: selectedId === project.id ? '2px 2px 0 var(--crt-black)' : 'none',
                transform: selectedId === project.id ? 'translateX(4px)' : 'none',
                transition: 'all var(--duration-fast)'
              }}
            >
              {index + 1}. {project.title.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Mission Details (Main Content) */}
        <div style={{ flex: '2', minWidth: '350px', display: 'flex', flexDirection: 'column' }}>
          {selectedMission ? (
            <>
              {/* Large Project Visual Asset Slot */}
              <div className="asset-slot" style={{ 
                width: '100%', 
                height: '240px', 
                backgroundColor: 'var(--computer-grey)',
                border: 'var(--border-thick)',
                marginBottom: 'var(--space-4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column'
              }}>
                <span style={{ fontSize: '2rem' }}>🖼️</span>
                <span style={{ fontSize: '0.9rem' }}>[PROJECT_THUMBNAIL.PNG]</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <h3 className="text-display" style={{ fontSize: '1.8rem', color: 'var(--crt-black)', margin: 0 }}>{selectedMission.title}</h3>
                <Tag variant={selectedMission.status === 'Completed' ? 'status' : 'default'}>{selectedMission.status}</Tag>
              </div>

              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--arcade-purple)', marginBottom: 'var(--space-4)', fontWeight: 'bold' }}>
                {selectedMission.category.toUpperCase()}
              </div>

              <p style={{ fontFamily: 'var(--font-body)', lineHeight: '1.6', marginBottom: 'var(--space-6)', flexGrow: 1 }}>
                {selectedMission.description}
              </p>

              <div style={{ marginBottom: 'var(--space-6)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', marginBottom: 'var(--space-2)' }}>TECH STACK:</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                  {selectedMission.techStack.map(tech => (
                    <span key={tech} style={{ 
                      backgroundColor: 'var(--color-surface)', 
                      color: 'var(--color-text-dark)', 
                      padding: '4px 8px', 
                      fontSize: '0.8rem', 
                      fontFamily: 'var(--font-display)', 
                      border: 'var(--border-medium)',
                      boxShadow: '2px 2px 0 0 rgba(0,0,0,0.1)'
                    }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                {selectedMission.links.live && <Button variant="accent" style={{backgroundColor: 'var(--arcade-purple)', color: 'var(--warm-cream)'}}>VIEW PROJECT</Button>}
                {selectedMission.links.github && <Button variant="secondary">GITHUB</Button>}
              </div>
            </>
          ) : (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', color: 'var(--color-text-muted)' }}>
              SELECT A MISSION
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
