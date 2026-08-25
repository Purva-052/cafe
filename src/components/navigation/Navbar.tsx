import React, { useState, useEffect } from 'react';
import { X, Menu } from 'lucide-react';

interface NavbarProps {
  onOpenReservation: () => void;
  isPlaying: boolean;
  onToggleSound: () => void;
}

const NAV_LINKS = [
  { label: 'The Café', href: '#arrival' },
  { label: 'Menu', href: '#menu' },
  { label: 'Origins', href: '#origin' },
  { label: 'Heritage', href: '#heritage' },
  { label: 'Visit', href: '#visit' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation, isPlaying, onToggleSound }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          paddingTop: scrolled ? '1rem' : '1.5rem',
          paddingBottom: scrolled ? '1rem' : '1.5rem',
          background: scrolled ? 'rgba(11, 10, 18, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}
      >
        <div className="max-w-screen-2xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col leading-none group" aria-label="Jazean — Home">
            <span
              className="text-[#EDE8DF] tracking-[0.32em] text-sm font-normal group-hover:text-[#C4612A] transition-colors duration-300"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              JAZEAN
            </span>
            <span
              className="text-[#9A9088] tracking-[0.25em] text-[8px] uppercase mt-0.5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Home of Arabica
            </span>
          </a>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[11px] tracking-[0.2em] uppercase font-normal text-[#9A9088] hover:text-[#EDE8DF] transition-colors duration-300 group py-1"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-[#C4612A] group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Sound toggle */}
            <button
              onClick={onToggleSound}
              aria-label={isPlaying ? 'Mute ambient sound' : 'Play ambient sound'}
              className="hidden md:flex items-center gap-1.5 text-[9px] tracking-[0.25em] uppercase text-[#9A9088] hover:text-[#EDE8DF] transition-colors p-2 cursor-pointer"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              <span className="relative flex items-center gap-0.5">
                {[1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="inline-block w-0.5 bg-current rounded-full"
                    style={{
                      height: isPlaying ? `${6 + i * 3}px` : '6px',
                      transition: 'height 0.4s ease',
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </span>
              <span>{isPlaying ? 'Sound' : 'Silent'}</span>
            </button>

            {/* Reserve CTA */}
            <button
              onClick={onOpenReservation}
              className="btn-terra hidden md:inline-flex"
              style={{ paddingTop: '0.65rem', paddingBottom: '0.65rem' }}
            >
              Reserve
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[#EDE8DF] hover:text-[#C4612A] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className="fixed inset-0 z-40 lg:hidden flex flex-col justify-between p-8 pt-28 pb-12"
        style={{
          background: '#0B0A12',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transition: 'opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <nav className="flex flex-col gap-2">
          <span
            className="text-[9px] tracking-[0.35em] uppercase text-[#5A504A] mb-4"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Navigation
          </span>
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-[#EDE8DF] hover:text-[#C4612A] border-b border-[rgba(255,255,255,0.06)] py-4 transition-colors"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1.8rem, 7vw, 2.8rem)',
                transitionDelay: menuOpen ? `${i * 0.06}s` : '0s',
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => { setMenuOpen(false); onOpenReservation(); }}
            className="btn-terra w-full justify-center text-center"
          >
            Reserve a Tasting
          </button>
          <p
            className="text-center text-[#5A504A] text-[9px] tracking-[0.3em] uppercase"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Riyadh · AlUla · Jeddah
          </p>
        </div>
      </div>
    </>
  );
};
