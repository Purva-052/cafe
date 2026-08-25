import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * THE LIGHT TABLE — The "wow" moment.
 * A full-screen dark section with the cherry macro photo
 * and a scroll-triggered reveal of "Only the red ones."
 * On desktop: parallax depth + clip-reveal text.
 * On mobile: static image + scroll reveal text.
 */
export const LightTable: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const img = imgRef.current;
    const caption = captionRef.current;
    if (!section || !text || !img || !caption) return;

    // Image subtle scale on scroll
    gsap.fromTo(
      img,
      { scale: 1.05 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      }
    );

    // Text reveal — clip from left, centered
    gsap.fromTo(
      text,
      { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.6,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 55%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Caption fade
    gsap.fromTo(
      caption,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'power3.out',
        delay: 0.6,
        scrollTrigger: {
          trigger: section,
          start: 'top 50%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[80vh] md:min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: '#080608' }}
      aria-labelledby="light-table-heading"
    >
      {/* Full bleed cherry macro */}
      <div className="absolute inset-0">
        <img
          ref={imgRef}
          src="/images/cherries-macro.png"
          alt="Ripe red coffee cherries — only the red ones are hand-selected"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(5, 3, 2, 0.55)' }}
        />
        {/* Vignette */}
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, transparent 35%, rgba(5,3,2,0.8) 100%)' }}
        />
      </div>

      {/* Centered reveal text */}
      <div className="relative z-10 text-center px-6">
        <div ref={textRef} style={{ clipPath: 'inset(0 100% 0 0)' }}>
          <h2
            id="light-table-heading"
            className="text-[#EDE8DF] mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.5rem, 8vw, 8rem)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              lineHeight: 0.9,
            }}
          >
            <em>Only</em> the red ones.
          </h2>
        </div>

        <p
          ref={captionRef}
          className="text-[#9A9088] mx-auto max-w-xs"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.8125rem',
            fontWeight: 300,
            lineHeight: 1.7,
            opacity: 0,
          }}
        >
          The single rule of specialty coffee hand-selection. It explains everything about price, quality, and why your first sip is worth the wait.
        </p>

        {/* Footnote label */}
        <div
          className="mt-12 flex items-center justify-center gap-3 text-[#3A3030]"
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '9px', letterSpacing: '0.35em', textTransform: 'uppercase' }}
        >
          <span className="w-5 h-px bg-current" />
          <span>Jazan Highlands · Hand Sorted</span>
          <span className="w-5 h-px bg-current" />
        </div>
      </div>
    </section>
  );
};
