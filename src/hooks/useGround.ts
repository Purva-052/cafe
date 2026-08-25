import { useEffect, useState } from 'react';

/**
 * Which ground is under a given screen height. Fixed furniture (the rail,
 * the top bar) uses this to flip its own colour when the page inverts at
 * the qahwa section, instead of relying on a blend mode — difference blend
 * turns the cherry marker cyan over paper, which is worse than no marker.
 */
export function useGround(probe: number | (() => number)) {
  const [ground, setGround] = useState('cold');

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = typeof probe === 'function' ? probe() : probe;
      const sections = document.querySelectorAll<HTMLElement>('[data-ground]');
      let found = 'cold';
      sections.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) found = s.dataset.ground || 'cold';
      });
      setGround((g) => (g === found ? g : found));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [probe]);

  return ground;
}
