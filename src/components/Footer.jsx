import React from 'react';
import { ArrowUp, Heart, Code2 } from 'lucide-react';

export const Footer = ({ data }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        padding: '3rem 0 2rem 0',
        borderTop: '1px solid var(--border-color)',
        background: 'var(--bg-secondary)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: '2rem',
          }}
        >
          {/* Logo & Tagline */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, var(--accent-color), var(--accent-secondary))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '1rem',
                color: '#000',
              }}
            >
              {data.profile.name ? data.profile.name.substring(0, 2).toUpperCase() : 'DEV'}
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                {data.profile.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Crafted with React & Modern Glassmorphism CSS
              </div>
            </div>
          </div>

          {/* Quick Footer Links */}
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--accent-color)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--text-secondary)')}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Back To Top Button */}
          <button
            onClick={scrollToTop}
            className="btn btn-secondary"
            style={{ width: '42px', height: '42px', padding: 0, borderRadius: '50%' }}
            title="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>

        <div
          style={{
            textAlign: 'center',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-color)',
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
          }}
        >
          <span>© {new Date().getFullYear()} {data.profile.name}. Designed & Built with</span>
          <Heart size={14} color="var(--accent-color)" fill="var(--accent-color)" />
        </div>
      </div>
    </footer>
  );
};
