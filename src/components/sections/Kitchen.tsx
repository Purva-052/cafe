import React, { useEffect, useRef } from 'react';
import { KITCHEN } from '../../data/site';
import { StationMark, Strata } from '../ui/Bits';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { gsap, ScrollTrigger, reducedMotion } from '../../lib/motion';

/**
 * 03 — WORTH THE TRIP
 *
 * Four things people come back for, laid out as a spread that moves
 * sideways while you scroll down. Each panel opens the same way a plate
 * arrives: the photograph crops open, then the name, then what is in it,
 * then the price. On touch it becomes a plain vertical stack with the
 * identical reveal, so nothing depends on the horizontal trick.
 */
export const Kitchen: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery('(min-width: 1024px)');
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');

  // Reveal is driven by real on-screen position, so it behaves the same
  // whether the panel arrived by moving sideways or by scrolling past.
  useEffect(() => {
    const panels = root.current?.querySelectorAll<HTMLElement>('.kitchen-panel');
    if (!panels?.length) return;
    // Only hide the panels once we know something is going to reveal them.
    root.current!.dataset.anim = 'on';
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.setAttribute('data-in', 'true');
        });
      },
      { threshold: 0.32 }
    );
    panels.forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, [wide]);

  useEffect(() => {
    if (!wide || still || reducedMotion() || !root.current || !track.current) return;
    // The row layout only exists while something is driving it sideways.
    // Without this the track would be unreachable past the viewport edge.
    const section = root.current;
    section.dataset.h = 'on';
    const ctx = gsap.context(() => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth + 32;
      gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current!,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    }, root);
    return () => {
      ctx.revert();
      delete section.dataset.h;
      ScrollTrigger.refresh();
    };
  }, [wide, still]);

  return (
    <section
      ref={root}
      id="kitchen"
      data-ground="warm"
      className="kitchen"
      aria-labelledby="kitchen-heading"
    >
      <div ref={track} className="kitchen-track">
        <div className="kitchen-intro">
          <StationMark index="03" label="What people come back for" />
          <Strata
            id="kitchen-heading"
            as="h2"
            size="ridge"
            lines={['Worth', 'the trip']}
          />
          <p className="t-body">
The pastry case is small on purpose and the coffee list is shorter than it
            looks. These four are the reason people cross town.
          </p>
        </div>

        {KITCHEN.map((item, i) => (
          <article key={item.id} className="kitchen-panel">
            <figure className="kitchen-plate grain">
              <img
                src={`/images/${item.plate}-1024.jpg`}
                srcSet={`/images/${item.plate}-512.jpg 512w, /images/${item.plate}-1024.jpg 1024w`}
                sizes="(max-width: 1023px) 92vw, 34vw"
                alt={item.plateAlt}
                loading="lazy"
                decoding="async"
                width={1024}
                height={1024}
              />
            </figure>
            <div className="kitchen-meta">
              <span className="t-data-xs kitchen-index">
                {String(i + 1).padStart(2, '0')} / {String(KITCHEN.length).padStart(2, '0')}
              </span>
              <h3 className="t-terrain kitchen-name">{item.name}</h3>
              <p className="t-voice kitchen-arabic" lang="ar" dir="rtl">
                {item.arabic}
              </p>
              <p className="t-body kitchen-note">{item.note}</p>
              <span className="t-data-lg kitchen-price tabular">{item.price}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
