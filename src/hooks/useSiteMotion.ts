import { useEffect } from 'react';
import { gsap, ScrollTrigger, reducedMotion, EASE } from '../lib/motion';

/**
 * One motion pass for the whole document.
 *
 * Three reveal primitives, each with a reason to exist:
 *   [data-wipe]   photographs open like a print being pulled — clip
 *                 wipe plus a counter-scale inside, never a fade.
 *   .mask-line    headlines rise out of a mask, one stratum at a time.
 *   [data-count]  numbers count, because they are measurements.
 *
 * Body copy is deliberately excluded. It is there to be read on arrival.
 */
export function useSiteMotion(ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    if (reducedMotion()) {
      document.querySelectorAll<HTMLElement>('[data-wipe]').forEach((el) => {
        el.style.clipPath = 'none';
      });
      document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        el.textContent = el.dataset.countTo ?? el.textContent;
      });
      return;
    }

    const ctx = gsap.context(() => {
      // ── Photographs ────────────────────────────────────
      gsap.utils.toArray<HTMLElement>('[data-wipe]').forEach((el) => {
        const img = el.querySelector('img');
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        });
        tl.to(el, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.15,
          ease: EASE,
        });
        if (img) {
          tl.fromTo(
            img,
            { scale: 1.14 },
            { scale: 1, duration: 1.5, ease: EASE },
            0
          );
        }
      });

      // ── Headlines ──────────────────────────────────────
      gsap.utils.toArray<HTMLElement>('[data-mask]').forEach((group) => {
        const spans = group.querySelectorAll<HTMLElement>('.mask-line > span');
        if (!spans.length) return;
        gsap.fromTo(
          spans,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 1.0,
            ease: EASE,
            stagger: 0.075,
            scrollTrigger: { trigger: group, start: 'top 86%', once: true },
          }
        );
      });

      // ── Measurements ───────────────────────────────────
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const to = parseFloat(el.dataset.countTo ?? '0');
        const from = parseFloat(el.dataset.countFrom ?? '0');
        const decimals = parseInt(el.dataset.countDecimals ?? '0', 10);
        const grouped = el.dataset.countGroup === 'true';
        const obj = { v: from };
        gsap.to(obj, {
          v: to,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            const n = obj.v.toFixed(decimals);
            el.textContent = grouped
              ? Number(n).toLocaleString('en-US', {
                  minimumFractionDigits: decimals,
                  maximumFractionDigits: decimals,
                })
              : n;
          },
        });
      });

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, [ready]);
}
