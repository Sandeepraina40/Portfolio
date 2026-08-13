import React, { useState } from 'react';
import { X, Upload, User, Sparkles, Check } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export const ProfileCustomizerModal = ({ isOpen, onClose, data, onSave }) => {
  const [profileState, setProfileState] = useState({
    name: data.profile.name || '',
    title: data.profile.title || '',
    photoUrl: data.profile.photoUrl || '',
    githubUrl: data.profile.githubUrl || '',
    linkedinUrl: data.profile.linkedinUrl || '',
    email: data.profile.email || '',
    bio: data.profile.bio || '',
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handlePhotoFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileState((prev) => ({ ...prev, photoUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(profileState);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(12px)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
      onClick={onClose}
    >
      <div
        className="glass-card"
        style={{
          maxWidth: '580px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
          <Sparkles size={22} color="var(--accent-color)" />
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Live Profile Configurator
          </h3>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
          Paste or upload your Photo, GitHub, and LinkedIn links to update your portfolio in real time!
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Photo Dropzone / URL Input */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.4rem' }}>
              Profile Photo (URL or File Upload)
            </label>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              {profileState.photoUrl && (
                <img
                  src={profileState.photoUrl}
                  alt="Preview"
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid var(--accent-color)',
                  }}
                />
              )}
              <input
                type="text"
                placeholder="https://example.com/my-photo.jpg"
                value={profileState.photoUrl}
                onChange={(e) => setProfileState({ ...profileState, photoUrl: e.target.value })}
                style={{
                  flex: 1,
                  padding: '0.75rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
              <label
                className="btn btn-secondary"
                style={{ padding: '0.6rem 0.9rem', fontSize: '0.8rem', cursor: 'pointer', gap: '0.3rem' }}
              >
                <Upload size={14} />
                <span>Upload</span>
                <input type="file" accept="image/*" onChange={handlePhotoFileUpload} style={{ display: 'none' }} />
              </label>
            </div>
          </div>

          {/* Full Name & Title */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.4rem' }}>
                Full Name
              </label>
              <input
                type="text"
                value={profileState.name}
                onChange={(e) => setProfileState({ ...profileState, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.4rem' }}>
                Title / Role
              </label>
              <input
                type="text"
                value={profileState.title}
                onChange={(e) => setProfileState({ ...profileState, title: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {/* GitHub & LinkedIn URLs */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.4rem' }}>
              GitHub Profile Link
            </label>
            <div style={{ position: 'relative' }}>
              <Github size={16} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="https://github.com/your-username"
                value={profileState.githubUrl}
                onChange={(e) => setProfileState({ ...profileState, githubUrl: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.9rem 0.75rem 2.4rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.4rem' }}>
              LinkedIn Profile Link
            </label>
            <div style={{ position: 'relative' }}>
              <Linkedin size={16} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="https://linkedin.com/in/your-profile"
                value={profileState.linkedinUrl}
                onChange={(e) => setProfileState({ ...profileState, linkedinUrl: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.9rem 0.75rem 2.4rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {/* Bio Summary */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.4rem' }}>
              Hero Bio Summary
            </label>
            <textarea
              rows={3}
              value={profileState.bio}
              onChange={(e) => setProfileState({ ...profileState, bio: e.target.value })}
              style={{
                width: '100%',
                padding: '0.75rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                outline: 'none',
                resize: 'vertical',
              }}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ marginTop: '0.5rem', width: '100%', padding: '0.85rem' }}
          >
            {savedSuccess ? (
              <>
                <Check size={18} />
                <span>Updated Live!</span>
              </>
            ) : (
              <span>Save & Apply Changes</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
