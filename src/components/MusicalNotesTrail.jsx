import React, { useEffect, useState, useRef, useCallback } from 'react';

const MUSIC_NOTES = ['♪', '♫', '♩', '♬', '𝄞', '𝄢', '♭', '♮'];
const NOTE_COLORS = [
  '#1769aa', // Brand Blue
  '#e3a33e', // Brand Amber
  '#123b66', // Deep Ink Blue
  '#0284c7', // Sky Blue
  '#0d9488', // Teal
  '#d97706', // Warm Amber
  '#6366f1', // Indigo
  '#ec4899', // Rose Pink
];

export const MusicalNotesTrail = () => {
  const [notes, setNotes] = useState([]);
  const lastPosRef = useRef({ x: 0, y: 0, time: 0 });
  const noteIdRef = useRef(0);

  const spawnNote = useCallback((x, y, isBurst = false) => {
    const id = ++noteIdRef.current;
    const note = MUSIC_NOTES[Math.floor(Math.random() * MUSIC_NOTES.length)];
    const color = NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
    const size = isBurst ? Math.floor(Math.random() * 14) + 18 : Math.floor(Math.random() * 12) + 14;
    const rotation = (Math.random() - 0.5) * 60;
    const drift = (Math.random() - 0.5) * 80;
    const duration = isBurst ? 1.4 : 1.1 + Math.random() * 0.4;
    
    // Add tiny random offset near cursor
    const offsetX = (Math.random() - 0.5) * (isBurst ? 30 : 16);
    const offsetY = (Math.random() - 0.5) * (isBurst ? 30 : 16);

    const newParticle = {
      id,
      x: x + offsetX,
      y: y + offsetY,
      note,
      color,
      size,
      rotation,
      drift,
      duration,
    };

    setNotes((prev) => {
      // Keep max 40 notes active to prevent any performance overhead
      const trimmed = prev.length > 35 ? prev.slice(prev.length - 30) : prev;
      return [...trimmed, newParticle];
    });

    // Auto-remove after duration
    setTimeout(() => {
      setNotes((prev) => prev.filter((p) => p.id !== id));
    }, duration * 1000);
  }, []);

  useEffect(() => {
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const handleMouseMove = (e) => {
      const now = performance.now();
      const last = lastPosRef.current;
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Only spawn note if cursor moved at least 22px and at least 45ms passed
      if (dist > 22 && now - last.time > 45) {
        lastPosRef.current = { x: e.clientX, y: e.clientY, time: now };
        spawnNote(e.clientX, e.clientY, false);
      }
    };

    const handleClick = (e) => {
      // Spawn a playful musical burst of 3-4 notes on click
      for (let i = 0; i < 4; i++) {
        setTimeout(() => {
          spawnNote(e.clientX, e.clientY, true);
        }, i * 40);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, [spawnNote]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 99999,
        overflow: 'hidden',
      }}
    >
      {notes.map((p) => (
        <span
          key={p.id}
          className="musical-trail-note"
          style={{
            position: 'absolute',
            left: `${p.x}px`,
            top: `${p.y}px`,
            color: p.color,
            fontSize: `${p.size}px`,
            fontFamily: 'serif, system-ui',
            fontWeight: 'bold',
            textShadow: `0 2px 8px ${p.color}40`,
            transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`,
            animation: `epdfNoteFloat ${p.duration}s cubic-bezier(0.22, 1, 0.36, 1) forwards`,
            '--drift': `${p.drift}px`,
            userSelect: 'none',
            pointerEvents: 'none',
            willChange: 'transform, opacity',
          }}
        >
          {p.note}
        </span>
      ))}
    </div>
  );
};

export default MusicalNotesTrail;
