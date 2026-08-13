import React, { useState, useEffect } from 'react';
import { Menu, X, Palette, Edit3, Moon, Sun } from 'lucide-react';

export const Navbar = ({ data, accentTheme, setAccentTheme, onOpenCustomizer }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themePickerOpen, setThemePickerOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const themes = [
    { id: 'cyan', label: 'Electric Cyan', color: '#00f2fe' },
    { id: 'violet', label: 'Aurora Violet', color: '#a855f7' },
    { id: 'emerald', label: 'Emerald Neon', color: '#10b981' },
    { id: 'sunset', label: 'Sunset Crimson', color: '#ff5e62' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        padding: scrolled ? '0.75rem 0' : '1.25rem 0',
        transition: 'all 0.3s ease',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <a
          href="#home"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            textDecoration: 'none',
            color: 'var(--text-primary)',
          }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, var(--accent-color), var(--accent-secondary))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '800',
              fontSize: '1.2rem',
              color: '#000',
              boxShadow: '0 0 15px var(--accent-glow)',
            }}
          >
            {data.profile.name ? data.profile.name.substring(0, 2).toUpperCase() : 'DEV'}
          </div>
          <div>
            <span style={{ fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-0.3px', display: 'block', lineHeight: 1.1 }}>
              {data.profile.name}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)', fontFamily: 'var(--font-mono)' }}>
              &lt;Portfolio /&gt;
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          className="glass-card"
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '1.5rem',
            padding: '0.5rem 1.5rem',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--border-color)',
          }}
          css-desktop="true"
        >
          <style>{`
            @media (min-width: 850px) {
              [css-desktop="true"] { display: flex !important; }
            }
          `}</style>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                fontWeight: 500,
                fontSize: '0.95rem',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--accent-color)')}
              onMouseLeave={(e) => (e.target.style.color = 'var(--text-secondary)')}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls (Theme Customizer & Profile Editor) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Accent Color Palette Selector */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setThemePickerOpen(!themePickerOpen)}
              className="btn btn-secondary"
              style={{
                padding: '0.5rem 0.85rem',
                fontSize: '0.85rem',
                gap: '0.4rem',
                borderRadius: 'var(--radius-full)',
              }}
              title="Change Accent Theme"
            >
              <Palette size={16} color="var(--accent-color)" />
              <span style={{ display: 'inline-block' }}>Theme</span>
            </button>

            {themePickerOpen && (
              <div
                className="glass-card"
                style={{
                  position: 'absolute',
                  top: '120%',
                  right: 0,
                  width: '200px',
                  padding: '0.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  zIndex: 200,
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '0.2rem' }}>
                  SELECT ACCENT COLOR
                </div>
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setAccentTheme(t.id);
                      setThemePickerOpen(false);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      padding: '0.5rem 0.75rem',
                      background: accentTheme === t.id ? 'var(--accent-soft)' : 'transparent',
                      border: accentTheme === t.id ? '1px solid var(--accent-color)' : '1px solid transparent',
                      borderRadius: 'var(--radius-sm)',
                      color: 'var(--text-primary)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      width: '100%',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: t.color }} />
                    {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Edit Profile Button */}
          <button
            onClick={onOpenCustomizer}
            className="btn btn-primary"
            style={{
              padding: '0.55rem 1.1rem',
              fontSize: '0.85rem',
              gap: '0.4rem',
            }}
          >
            <Edit3 size={15} />
            <span>Update Details</span>
          </button>

          {/* Mobile Menu Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              padding: '0.4rem',
            }}
            css-mobile-toggle="true"
          >
            <style>{`
              @media (min-width: 850px) {
                [css-mobile-toggle="true"] { display: none !important; }
              }
            `}</style>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="glass-card"
          style={{
            margin: '0.5rem 1.5rem',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            borderRadius: 'var(--radius-md)',
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                color: 'var(--text-primary)',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '1.05rem',
              }}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
