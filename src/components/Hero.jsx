import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, Download, Sparkles, Code, Edit2 } from 'lucide-react';
import { Github, Linkedin, Twitter } from './BrandIcons';

export const Hero = ({ data, onOpenCustomizer }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = data.profile.typingRoles || ['Full-Stack Developer', 'UI/UX Architect'];

  // Typing text effect
  useEffect(() => {
    const fullText = roles[roleIndex % roles.length];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && currentText === fullText) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => prev + 1);
      } else {
        setCurrentText(
          isDeleting
            ? fullText.substring(0, currentText.length - 1)
            : fullText.substring(0, currentText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, roles]);

  return (
    <section
      id="home"
      className="section"
      style={{
        paddingTop: '9rem',
        paddingBottom: '5rem',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3.5rem',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Text & Content */}
          <div>
            {/* Status Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.4rem 1rem',
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-full)',
                marginBottom: '1.5rem',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  boxShadow: '0 0 10px #10b981',
                }}
              />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {data.profile.status}
              </span>
            </div>

            {/* Name Heading */}
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                marginBottom: '1rem',
                letterSpacing: '-1px',
              }}
            >
              Hi, I'm <br />
              <span className="gradient-accent-text">{data.profile.name}</span>
            </h1>

            {/* Animated Typing Subtitle */}
            <div
              style={{
                fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '1.5rem',
                minHeight: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <span style={{ color: 'var(--accent-color)' }}>&gt;</span>
              <span>{currentText}</span>
              <span
                style={{
                  display: 'inline-block',
                  width: '3px',
                  height: '1.4em',
                  backgroundColor: 'var(--accent-color)',
                  animation: 'pulseGlow 1s infinite',
                }}
              />
            </div>

            {/* Bio Paragraph */}
            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--text-secondary)',
                marginBottom: '2.5rem',
                maxWidth: '560px',
                lineHeight: 1.7,
              }}
            >
              {data.profile.bio}
            </p>

            {/* CTA Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
              <a href="#projects" className="btn btn-primary">
                <span>View Portfolio</span>
                <ArrowRight size={18} />
              </a>

              <a href="#contact" className="btn btn-secondary">
                <Mail size={18} />
                <span>Get In Touch</span>
              </a>
            </div>

            {/* Social Links Bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                CONNECT:
              </span>
              <div style={{ display: 'flex', gap: '0.8rem' }}>
                {[
                  { icon: Github, href: data.profile.githubUrl, label: 'GitHub' },
                  { icon: Linkedin, href: data.profile.linkedinUrl, label: 'LinkedIn' },
                  { icon: Twitter, href: data.profile.twitterUrl, label: 'Twitter' },
                  { icon: Mail, href: `mailto:${data.profile.email}`, label: 'Email' },
                ].map((social, i) => {
                  const IconComp = social.icon;
                  return (
                    <a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        background: 'var(--bg-glass)',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-secondary)',
                        transition: 'all 0.3s ease',
                        textDecoration: 'none',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--accent-color)';
                        e.currentTarget.style.color = 'var(--accent-color)';
                        e.currentTarget.style.boxShadow = '0 0 15px var(--accent-glow)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                        e.currentTarget.style.color = 'var(--text-secondary)';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.transform = 'none';
                      }}
                    >
                      <IconComp size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Avatar Frame & Photo */}
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            {/* Glowing Backdrop Aura */}
            <div
              style={{
                position: 'absolute',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
                filter: 'blur(30px)',
                zIndex: -1,
              }}
            />

            <div
              className="glass-card animate-float"
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '360px',
                padding: '1.25rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-highlight)',
                textAlign: 'center',
              }}
            >
              {/* Photo Frame Container */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  paddingTop: '115%', // 1:1.15 Aspect ratio for executive headshot framing
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  marginBottom: '1.25rem',
                  border: '2px solid var(--accent-glow)',
                  boxShadow: '0 0 25px var(--accent-glow)',
                  background: 'var(--bg-secondary)',
                }}
              >
                <img
                  src={data.profile.photoUrl}
                  alt={data.profile.name}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 15%',
                    filter: 'contrast(1.06) brightness(1.02) saturate(1.04)',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
                  onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />

                {/* Subtle Edge Vignette Overlay to blend background */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    background: 'radial-gradient(circle at center, transparent 55%, rgba(10, 13, 20, 0.45) 100%), linear-gradient(180deg, transparent 70%, rgba(10, 13, 20, 0.8) 100%)',
                  }}
                />

                {/* Edit Photo Quick Overlay Button */}
                <button
                  onClick={onOpenCustomizer}
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    right: '10px',
                    background: 'rgba(0, 0, 0, 0.75)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid var(--accent-color)',
                    borderRadius: 'var(--radius-full)',
                    color: 'var(--accent-color)',
                    padding: '0.4rem 0.8rem',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontWeight: 600,
                  }}
                >
                  <Edit2 size={12} />
                  Change Photo
                </button>
              </div>

              {/* Title & Badge */}
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {data.profile.name}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--accent-color)', fontFamily: 'var(--font-mono)' }}>
                  {data.profile.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
