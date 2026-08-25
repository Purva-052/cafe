import React, { useEffect, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Only desktop
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mx = -100, my = -100;
    let rx = -100, ry = -100;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const tick = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      }
      // Ring lags behind
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const onEnterLink = () => {
      if (dotRef.current) { dotRef.current.style.width = '6px'; dotRef.current.style.height = '6px'; }
      if (ringRef.current) { ringRef.current.style.width = '56px'; ringRef.current.style.height = '56px'; ringRef.current.style.borderColor = 'rgba(196,97,42,0.9)'; }
    };
    const onLeaveLink = () => {
      if (dotRef.current) { dotRef.current.style.width = '10px'; dotRef.current.style.height = '10px'; }
      if (ringRef.current) { ringRef.current.style.width = '38px'; ringRef.current.style.height = '38px'; ringRef.current.style.borderColor = 'rgba(196,97,42,0.5)'; }
    };

    document.addEventListener('mousemove', onMove);
    rafRef.current = requestAnimationFrame(tick);

    const links = document.querySelectorAll('a, button, [role="button"]');
    links.forEach(l => { l.addEventListener('mouseenter', onEnterLink); l.addEventListener('mouseleave', onLeaveLink); });

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
};
