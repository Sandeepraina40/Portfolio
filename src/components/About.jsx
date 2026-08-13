import React from 'react';
import { Award, Code2, GitCommit, Users, CheckCircle2, Cpu, Zap, ShieldCheck } from 'lucide-react';

export const About = ({ data }) => {
  const iconMap = {
    Award: Award,
    Code2: Code2,
    GitCommit: GitCommit,
    Users: Users,
  };

  const pillars = [
    {
      icon: Zap,
      title: "Performance First",
      desc: "Optimizing bundle sizes, sub-second renders, and responsive load times across every device."
    },
    {
      icon: Cpu,
      title: "Clean Architecture",
      desc: "Writing modular, self-documenting code with reusable React component hierarchies."
    },
    {
      icon: ShieldCheck,
      title: "Pixel Perfection",
      desc: "Focusing on micro-animations, glassmorphic UI polish, fluid layouts, and design consistency."
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Code2 size={14} />
            <span>BACKGROUND & EXPERIENCE</span>
          </div>
          <h2 className="section-title">
            About <span className="gradient-accent-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Combining software engineering principles with modern visual UI craftsmanship to build web applications that leave a lasting impression.
          </p>
        </div>

        {/* Stats Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
            marginBottom: '4rem',
          }}
        >
          {data.stats.map((stat, idx) => {
            const IconComponent = iconMap[stat.icon] || Code2;
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.75rem',
                  textAlign: 'center',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'var(--accent-soft)',
                    color: 'var(--accent-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1rem auto',
                    border: '1px solid var(--border-highlight)',
                  }}
                >
                  <IconComponent size={24} />
                </div>
                <div
                  style={{
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    lineHeight: 1,
                    marginBottom: '0.4rem',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Pillars / Philosophy Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2.0rem',
          }}
        >
          {pillars.map((pillar, i) => {
            const PillarIcon = pillar.icon;
            return (
              <div
                key={i}
                className="glass-card"
                style={{
                  padding: '2rem',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    padding: '0.75rem',
                    borderRadius: '12px',
                    background: 'var(--accent-soft)',
                    color: 'var(--accent-color)',
                    marginBottom: '1.25rem',
                  }}
                >
                  <PillarIcon size={26} />
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                  {pillar.title}
                </h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
