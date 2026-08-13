import React, { useState } from 'react';
import { MessageSquareQuote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export const Testimonials = ({ data }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = data.testimonials || [];
  if (testimonials.length === 0) return null;

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <MessageSquareQuote size={14} />
            <span>CLIENT & PEER FEEDBACK</span>
          </div>
          <h2 className="section-title">
            Testimonials & <span className="gradient-accent-text">Endorsements</span>
          </h2>
        </div>

        <div style={{ maxWidth: '750px', margin: '0 auto', position: 'relative' }}>
          <div className="glass-card" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.3rem', color: '#f59e0b', marginBottom: '1.5rem' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="#f59e0b" />
              ))}
            </div>

            <p style={{ fontSize: '1.15rem', color: 'var(--text-primary)', fontStyle: 'italic', lineHeight: 1.7, marginBottom: '2rem' }}>
              "{current.quote}"
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
              <img
                src={current.avatar}
                alt={current.author}
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid var(--accent-color)',
                }}
              />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                  {current.author}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {current.title}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
            <button
              onClick={prevTestimonial}
              className="btn btn-secondary"
              style={{ width: '42px', height: '42px', padding: 0, borderRadius: '50%' }}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextTestimonial}
              className="btn btn-secondary"
              style={{ width: '42px', height: '42px', padding: 0, borderRadius: '50%' }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
