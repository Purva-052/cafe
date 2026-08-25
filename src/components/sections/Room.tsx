import React, { useEffect, useRef } from 'react';
import { Plate } from '../ui/Plate';
import { StationMark } from '../ui/Bits';
import { gsap, ScrollTrigger, reducedMotion } from '../../lib/motion';

/**
 * 01 — THE ROOM
 *
 * The atmosphere section. One photograph fills the screen and drifts very
 * slightly against the scroll — enough that the room feels inhabited,
 * little enough that nobody notices it happening. Two detail plates sit
 * beneath it at different scales so the section reads as a spread rather
 * than a banner.
 */
export const Room: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.room-img',
        { scale: 1.14, yPercent: -4 },
        {
          scale: 1.02,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: '.room-frame', start: 'top bottom', end: 'bottom top', scrub: 1.2 },
        }
      );
      gsap.to('.room-caption', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: '.room-frame', start: 'top bottom', end: 'bottom top', scrub: 1.4 },
      });
    }, root);
    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section ref={root} id="room" data-ground="warm" className="room" aria-labelledby="room-heading">
      <div className="room-frame grain">
        <img
          className="room-img"
          src="/images/hero-interior-1024.jpg"
          srcSet="/images/hero-interior-512.jpg 512w, /images/hero-interior-1024.jpg 1024w"
          sizes="100vw"
          alt="Inside the café — travertine walls, copper fittings and long communal tables"
          loading="lazy"
          decoding="async"
          width={1024}
          height={1024}
        />
        <div className="room-veil" aria-hidden="true" />
        <div className="room-caption shell">
          <h2 id="room-heading" className="t-voice room-line" data-mask>
            <span className="mask-line">
              <span>Come for the coffee.</span>
            </span>
            <span className="mask-line">
              <span>
                <em className="room-em">Stay all morning.</em>
              </span>
            </span>
          </h2>
        </div>
      </div>

      <div className="room-spread shell">
        <div className="room-copy">
          <StationMark index="01" label="The room" />
          <p className="t-body">
            Big windows, slow music and enough table space to actually put a laptop down. The
            counter is built so you can watch the coffee being made without feeling like you
            are in the way.
          </p>
          <p className="t-body">
            Nobody will rush you for a second cup. There is a corner that catches the sun
            until about eleven, and people fight over it politely.
          </p>
        </div>

        <div className="room-detail room-detail-b">
          <Plate
            name="alula-sanctuary"
            alt="The AlUla room, glass opening onto red sandstone"
            ratio="4 / 5"
            grade="warm"
            wipe="down"
            sizes="(max-width: 767px) 88vw, 30vw"
          />
          <span className="t-data-xs room-detail-cap">AlUla, late afternoon</span>
        </div>
      </div>
    </section>
  );
};
