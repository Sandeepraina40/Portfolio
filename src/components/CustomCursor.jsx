import React, { useEffect, useState } from 'react';

export const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    // Hide cursor on touch devices
    if ('ontouchstart' in window) return;

    let animFrame;

    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if hovering interactive element
      const target = e.target;
      const isInteractive = target.closest('a, button, input, textarea, .glass-card, [role="button"]');
      setIsPointer(!!isInteractive);
    };

    window.addEventListener('mousemove', onMouseMove);

    // Smooth trailing calculation
    const loop = () => {
      setTrailingPos((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.18,
        y: prev.y + (position.y - prev.y) * 0.18,
      }));
      animFrame = requestAnimationFrame(loop);
    };

    animFrame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animFrame);
    };
  }, [position.x, position.y]);

  if (typeof window !== 'undefined' && 'ontouchstart' in window) {
    return null;
  }

  return (
    <>
      {/* Small Precision Dot */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: 'var(--accent-color)',
          transform: `translate3d(${position.x - 4}px, ${position.y - 4}px, 0) scale(${isPointer ? 0.5 : 1})`,
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'transform 0.1s ease',
          boxShadow: '0 0 10px var(--accent-color)',
        }}
      />
      {/* Outer Glowing Trailing Ring */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isPointer ? '48px' : '32px',
          height: isPointer ? '48px' : '32px',
          borderRadius: '50%',
          border: '1.5px solid var(--accent-color)',
          backgroundColor: isPointer ? 'var(--accent-soft)' : 'transparent',
          transform: `translate3d(${trailingPos.x - (isPointer ? 24 : 16)}px, ${trailingPos.y - (isPointer ? 24 : 16)}px, 0)`,
          pointerEvents: 'none',
          zIndex: 9998,
          transition: 'width 0.25s ease, height 0.25s ease, background-color 0.25s ease',
          boxShadow: isPointer ? '0 0 20px var(--accent-glow)' : 'none',
        }}
      />
    </>
  );
};
