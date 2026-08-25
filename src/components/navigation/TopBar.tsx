import React, { useEffect, useRef, useState } from 'react';
import { STATIONS } from '../../data/site';
import { LOCATIONS } from '../../data/locationData';
import { useGround } from '../../hooks/useGround';

interface TopBarProps {
  onOpenReservation: () => void;
}

/**
 * The bar carries three things: who this is, the one link people actually
 * come for, and an index. No scrim, no backdrop blur, no shrink-on-scroll —
 * it simply changes colour when the page inverts at the qahwa section.
 */
export const TopBar: React.FC<TopBarProps> = ({ onOpenReservation }) => {
  const [open, setOpen] = useState(false);
  const ground = useGround(46);
  const progressRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement.scrollHeight - window.innerHeight;
      const p = doc > 0 ? Math.min(Math.max(window.scrollY / doc, 0), 1) : 0;
      if (progressRef.current) progressRef.current.style.width = `${p * 100}%`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Sheet: lock scroll, trap focus, close on Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        openerRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !sheetRef.current) return;
      const items = sheetRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <div ref={progressRef} className="progress-mobile" aria-hidden="true" />

      <header className="topbar" data-light={ground === 'light' ? 'true' : 'false'}>
        <a href="#top" className="topbar-wordmark" aria-label="Jazean — top of page">
          Jazean
          <span className="topbar-sub">Coffee house</span>
        </a>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(0.9rem, 3vw, 2rem)' }}>
          <a href="#menu" className="topbar-link t-data">
            Menu
          </a>
          <button
            ref={openerRef}
            onClick={() => setOpen(true)}
            className="t-data"
            style={{ letterSpacing: '0.18em', fontWeight: 600 }}
            aria-expanded={open}
            aria-controls="nav-sheet"
          >
            Index
          </button>
        </div>
      </header>

      <div
        id="nav-sheet"
        ref={sheetRef}
        className="navsheet"
        data-open={open ? 'true' : 'false'}
        role="dialog"
        aria-modal="true"
        aria-label="Index"
        inert={!open}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <span className="t-data" style={{ color: 'var(--mist-500)' }}>
            Jazean · Riyadh, AlUla, Jeddah
          </span>
          <button
            ref={closeRef}
            onClick={() => setOpen(false)}
            className="t-data"
            style={{ letterSpacing: '0.18em', fontWeight: 600, color: 'var(--mist-100)' }}
          >
            Close
          </button>
        </div>

        <nav aria-label="Sections" style={{ margin: 'clamp(2rem, 6vh, 4rem) 0' }}>
          {STATIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="navsheet-item"
              onClick={() => setOpen(false)}
            >
              <span className="t-data-xs station-index" style={{ flex: 'none' }}>
                {s.index}
              </span>
              <span
                className="t-terrain"
                style={{ fontSize: 'clamp(1.75rem, 6.5vw, 4rem)', lineHeight: 0.92 }}
              >
                {s.label}
              </span>
            </a>
          ))}
        </nav>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1.5rem',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div className="t-data" style={{ color: 'var(--mist-500)', lineHeight: 1.9 }}>
            {LOCATIONS.map((l) => (
              <span key={l.id} style={{ marginRight: '1.25rem' }}>
                {l.city}
              </span>
            ))}
          </div>
          <button
            className="act"
            style={{ color: 'var(--mist-100)' }}
            onClick={() => {
              setOpen(false);
              onOpenReservation();
            }}
          >
            <span>Book a table</span>
          </button>
        </div>
      </div>
    </>
  );
};
