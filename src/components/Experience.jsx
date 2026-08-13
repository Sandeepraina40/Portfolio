import React from 'react';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, Award } from 'lucide-react';

export const Experience = ({ data }) => {
  return (
    <section id="experience" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Briefcase size={14} />
            <span>CAREER ROADMAP</span>
          </div>
          <h2 className="section-title">
            Experience & <span className="gradient-accent-text">Education</span>
          </h2>
          <p className="section-subtitle">
            A timeline of my professional intern roles, engineering milestones, and academic background.
          </p>
        </div>

        <div style={{ maxWidth: '850px', margin: '0 auto', position: 'relative', marginBottom: '4rem' }}>
          {/* Vertical Track Line */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              bottom: '20px',
              left: '24px',
              width: '2px',
              background: 'linear-gradient(180deg, var(--accent-color), var(--border-color))',
              opacity: 0.4,
            }}
          />

          {/* Work Experience Items */}
          {data.experience?.map((exp, idx) => (
            <div
              key={idx}
              style={{
                position: 'relative',
                paddingLeft: '65px',
                marginBottom: '3rem',
              }}
            >
              {/* Timeline Node Icon */}
              <div
                style={{
                  position: 'absolute',
                  top: '0',
                  left: '6px',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'var(--bg-main)',
                  border: '2px solid var(--accent-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-color)',
                  boxShadow: '0 0 15px var(--accent-glow)',
                  zIndex: 2,
                }}
              >
                <Briefcase size={18} />
              </div>

              {/* Experience Card */}
              <div className="glass-card" style={{ padding: '1.75rem', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {exp.role}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--accent-color)', fontFamily: 'var(--font-mono)' }}>
                    <Calendar size={14} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
                  <span>{exp.company}</span>
                  <span>•</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <MapPin size={14} />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {exp.description}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {exp.achievements.map((ach, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle2 size={16} color="var(--accent-color)" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Education Items */}
          {data.education?.map((edu, idx) => (
            <div
              key={idx}
              style={{
                position: 'relative',
                paddingLeft: '65px',
                marginBottom: '2rem',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '0',
                  left: '6px',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'var(--bg-main)',
                  border: '2px solid var(--accent-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-secondary)',
                  boxShadow: '0 0 15px var(--accent-glow)',
                  zIndex: 2,
                }}
              >
                <GraduationCap size={18} />
              </div>

              <div className="glass-card" style={{ padding: '1.75rem', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {edu.degree}
                  </h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--accent-secondary)', fontFamily: 'var(--font-mono)' }}>
                    {edu.period}
                  </span>
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  {edu.institution}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  {edu.details}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Highlight */}
        {data.certifications && (
          <div style={{ maxWidth: '850px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '1.5rem', textAlign: 'center', color: 'var(--text-primary)' }}>
              Verified <span className="gradient-accent-text">Certifications</span>
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {data.certifications.map((cert, i) => (
                <div key={i} className="glass-card" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{ padding: '0.5rem', borderRadius: '8px', background: 'var(--accent-soft)', color: 'var(--accent-color)' }}>
                      <Award size={20} />
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                        {cert.title}
                      </h4>
                      <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)', fontFamily: 'var(--font-mono)' }}>
                        {cert.issuer}
                      </span>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
