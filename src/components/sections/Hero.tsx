import React, { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap } from 'gsap';

interface HeroProps {
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const timeRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Mouse parallax on the image
  useEffect(() => {
    const el = containerRef.current;
    const img = imgRef.current;
    if (!el || !img) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const dx = (clientX / innerWidth - 0.5) * 18;
      const dy = (clientY / innerHeight - 0.5) * 10;
      img.style.transform = `scale(1.08) translate(${dx}px, ${dy}px)`;
    };

    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, []);

  // Hero entrance animation
  useEffect(() => {
    const tl = gsap.timeline({ delay: 2.2 }); // after preloader
    if (timeRef.current) {
      tl.fromTo(timeRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' });
    }
    if (subtitleRef.current) {
      tl.fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }, '-=0.5');
    }
    if (ctaRef.current) {
      tl.fromTo(ctaRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.4');
    }
    return () => { tl.kill(); };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col overflow-hidden"
      style={{ background: '#0B0A12' }}
      aria-label="Hero — Jazean Coffee"
    >
      {/* Full-bleed mountain photograph */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          src="/images/hero-mountain.png"
          alt="Jazan highlands mountain terraces at pre-dawn"
          data-parallax="hero"
          className="w-full h-full object-cover"
          style={{
            transformOrigin: 'center center',
            transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          loading="eager"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(11,10,18,0.55) 0%, rgba(11,10,18,0.2) 40%, rgba(11,10,18,0.6) 100%)',
        }} />
        {/* Subtle vignette */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(11,10,18,0.6) 100%)',
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between h-screen min-h-screen px-6 md:px-10 xl:px-16 py-8">

        {/* Top spacer for nav */}
        <div />

        {/* Main hero text — left aligned, large */}
        <div className="max-w-screen-2xl mx-auto w-full">
          <div ref={timeRef} style={{ opacity: 0 }}>
            {/* Timestamp */}
            <div
              className="flex items-center gap-3 mb-6 md:mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              <span className="w-8 h-px bg-[#C4612A]" />
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#C4612A]">
                4 : 4 7 · A M
              </span>
            </div>

            {/* Main headline */}
            <h1
              className="text-[#EDE8DF] leading-[0.88] mb-0"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(3.5rem, 11vw, 12rem)',
                fontWeight: 400,
                letterSpacing: '-0.03em',
              }}
            >
              The mountain<br />
              <em style={{ fontStyle: 'italic', color: '#C4612A' }}>is already</em><br />
              awake.
            </h1>
          </div>

          {/* Subtitle + CTA */}
          <div ref={subtitleRef} className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-end gap-8 md:gap-16" style={{ opacity: 0 }}>
            <div>
              <p
                className="text-[#9A9088] max-w-xs leading-relaxed mb-0"
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem' }}
              >
                Saudi Arabia's finest Arabica, cultivated at 1,850 meters above sea level in the ancient highlands of Jazan.
              </p>
            </div>

            <div ref={ctaRef} className="flex flex-wrap items-center gap-4" style={{ opacity: 0 }}>
              <button onClick={onOpenReservation} className="btn-terra">
                Reserve a Tasting
              </button>
              <a href="#arrival" className="btn-outline">
                Enter the Hour
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-screen-2xl mx-auto w-full flex items-center justify-between py-4">
          <div
            className="flex items-center gap-6 text-[#5A504A]"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase' }}
          >
            <span>جازان</span>
            <span className="w-8 h-px bg-[#2C1F0E]" />
            <span>Kingdom of Saudi Arabia</span>
          </div>

          <a
            href="#arrival"
            className="flex items-center gap-2 text-[#5A504A] hover:text-[#EDE8DF] transition-colors group"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase' }}
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};
