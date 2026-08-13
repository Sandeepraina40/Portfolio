import React, { useState } from 'react';
import { Cpu, Terminal, Atom, FileCode2, Palette, Layers, Server, Database, Network, Code, Container, GitBranch, Zap } from 'lucide-react';
import { Figma } from './BrandIcons';

export const Skills = ({ data }) => {
  const [activeTab, setActiveTab] = useState('all');

  const iconMap = {
    Atom: Atom,
    FileCode2: FileCode2,
    Palette: Palette,
    Layers: Layers,
    Server: Server,
    Database: Database,
    Network: Network,
    Code: Code,
    Container: Container,
    GitBranch: GitBranch,
    Zap: Zap,
    Figma: Figma,
  };

  const filteredSkills =
    activeTab === 'all'
      ? data.skills
      : data.skills.filter((skill) => skill.category === activeTab);

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Cpu size={14} />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="section-title">
            Skills & <span className="gradient-accent-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive overview of my technical stack, frameworks, database systems, and development tools.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '3rem',
          }}
        >
          {data.skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              style={{
                padding: '0.6rem 1.4rem',
                borderRadius: 'var(--radius-full)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                background: activeTab === cat.id ? 'var(--accent-color)' : 'var(--bg-glass)',
                color: activeTab === cat.id ? '#000' : 'var(--text-secondary)',
                border: activeTab === cat.id ? '1px solid var(--accent-color)' : '1px solid var(--border-color)',
                boxShadow: activeTab === cat.id ? '0 4px 15px var(--accent-glow)' : 'none',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {filteredSkills.map((skill, idx) => {
            const SkillIcon = iconMap[skill.icon] || Terminal;
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        padding: '0.5rem',
                        borderRadius: '8px',
                        background: 'var(--accent-soft)',
                        color: 'var(--accent-color)',
                        display: 'flex',
                      }}
                    >
                      <SkillIcon size={20} />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                      {skill.name}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.85rem',
                      color: 'var(--accent-color)',
                      fontWeight: 600,
                    }}
                  >
                    {skill.level}%
                  </span>
                </div>

                {/* Meter Bar Container */}
                <div
                  style={{
                    width: '100%',
                    height: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    borderRadius: 'var(--radius-full)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${skill.level}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, var(--accent-color), var(--accent-secondary))',
                      borderRadius: 'var(--radius-full)',
                      transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)',
                      boxShadow: '0 0 10px var(--accent-glow)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
