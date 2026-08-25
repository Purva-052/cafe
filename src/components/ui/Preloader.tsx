import React, { useEffect, useState } from 'react';

export const Preloader: React.FC = () => {
  const [phase, setPhase] = useState<'loading' | 'revealing' | 'done'>('loading');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate asset loading with a nice progress feel
    const steps = [0, 15, 35, 55, 72, 88, 100];
    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setProgress(steps[i]);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setPhase('revealing'), 200);
        setTimeout(() => setPhase('done'), 900);
      }
    }, 220);

    return () => clearInterval(interval);
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{
        background: '#0B0A12',
        opacity: phase === 'revealing' ? 0 : 1,
        transition: phase === 'revealing' ? 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1)' : undefined,
        pointerEvents: phase === 'revealing' ? 'none' : undefined,
      }}
      aria-live="polite"
      aria-label="Loading Jazean"
    >
      {/* Logo */}
      <div className="mb-12 text-center">
        <span
          className="font-display text-[#EDE8DF] tracking-[0.35em] text-sm uppercase block mb-1"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          JAZEAN
        </span>
        <span
          className="font-body text-[9px] tracking-[0.4em] uppercase text-[#9A9088] block"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Home of Arabica
        </span>
      </div>

      {/* Progress line */}
      <div className="relative w-48 h-px bg-[#2C1F0E]">
        <div
          className="absolute top-0 left-0 h-full bg-[#C4612A]"
          style={{
            width: `${progress}%`,
            transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </div>

      {/* Tiny time label */}
      <div
        className="mt-8 text-[#5A504A] text-[10px] tracking-[0.3em] uppercase"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        4:47 AM
      </div>
    </div>
  );
};
