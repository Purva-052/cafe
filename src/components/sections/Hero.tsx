import React, { useEffect, useRef } from 'react';
import { Plate } from '../ui/Plate';
import { LOCATIONS } from '../../data/locationData';
import { gsap, reducedMotion, EASE } from '../../lib/motion';

/**
 * HERO
 *
 * Type-led rather than a full-bleed photograph, so the atmosphere section
 * that follows can be the first time the room fills the screen. Says what
 * the place is and where it is, then gets out of the way — the two things
 * a visitor actually wants are one click each.
 */
export const Hero: React.FC<{ ready: boolean; onOpenReservation: () => void }> = ({
  ready,
  onOpenReservation,
}) => {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ready || !root.current || reducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 });
      tl.fromTo(
        '[data-hero-line] > span',
        { yPercent: 112 },
        { yPercent: 0, duration: 1.1, ease: EASE, stagger: 0.085 }
      )
        .fromTo(
          '[data-hero-plate]',
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: EASE },
          0.3
        )
        .fromTo(
          '[data-hero-plate] img',
          { scale: 1.18 },
          { scale: 1, duration: 1.7, ease: EASE },
          0.3
        )
        .fromTo(
          '.hero-fade',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.85, ease: EASE, stagger: 0.07 },
          0.85
        );
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section ref={root} id="top" data-ground="ember" className="hero" aria-labelledby="hero-heading">
      <div className="column-rules" aria-hidden="true" />

      <div className="hero-grid shell">
        <p className="hero-eyebrow hero-fade t-voice t-voice-md">
          <em>Pull up a chair.</em>
        </p>

        <h1 id="hero-heading" className="t-terrain t-strata hero-head">
          <span className="mask-line" data-hero-line>
            <span>Good coffee</span>
          </span>
          <span className="mask-line" data-hero-line>
            <span>and somewhere</span>
          </span>
          <span className="mask-line" data-hero-line>
            <span>to sit<span className="hero-dot">.</span></span>
          </span>
        </h1>

        <div className="hero-plate-wrap" data-hero-plate>
          <Plate
            name="cafe-morning"
            alt="The Jazean counter in the morning, light falling across the bar"
            ratio="4 / 5"
            grade="warm"
            wipe="none"
            priority
            sizes="(max-width: 1023px) 72vw, 30vw"
            className="hero-plate"
          />
        </div>

        <p className="hero-body hero-fade t-body">
          A coffee house in {LOCATIONS.map((l) => l.city).join(', ').replace(/, ([^,]*)$/, ' and $1')}.
          We roast our own, bake in the morning, and pour qahwa for anyone who sits down.
        </p>

        <div className="hero-actions hero-fade">
          <a href="#menu" className="act act-solid">
            <span>See the menu</span>
          </a>
          <button className="act" onClick={onOpenReservation} style={{ color: 'var(--fg)' }}>
            <span>Book a table</span>
          </button>
        </div>

        <div className="hero-foot hero-fade">
          <span className="t-data" style={{ color: 'var(--fg-faint)' }}>
            جازان &nbsp;·&nbsp; Jazean Coffee Company
          </span>
          <a href="#room" className="hero-cue t-data">
            <span>Have a look inside</span>
            <span className="hero-cue-arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
