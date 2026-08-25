import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Jazean v2 — "The Hour" scroll animation system.
 * Uses data-reveal attributes for variety and contrast in animation types.
 */
export function useScrollAnimations() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    const init = () => {
      // ── Fade + slide up ─────────────────────
      gsap.utils.toArray<HTMLElement>('[data-reveal="up"]').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        });
      });

      // ── Slide from left ─────────────────────
      gsap.utils.toArray<HTMLElement>('[data-reveal="left"]').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        });
      });

      // ── Slide from right ────────────────────
      gsap.utils.toArray<HTMLElement>('[data-reveal="right"]').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        });
      });

      // ── Scale up ────────────────────────────
      gsap.utils.toArray<HTMLElement>('[data-reveal="scale"]').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          scale: 1,
          duration: 1.3,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        });
      });

      // ── Clip reveal (horizontal wipe) ───────
      gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.4,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        });
      });

      // ── Stagger children ────────────────────
      gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((container) => {
        const children = Array.from(container.children) as HTMLElement[];
        gsap.fromTo(
          children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: container, start: 'top 85%', toggleActions: 'play none none none' },
          }
        );
      });

      // ── Parallax on hero image ───────────────
      mm.add('(min-width: 768px)', () => {
        const heroImg = document.querySelector<HTMLElement>('[data-parallax="hero"]');
        if (heroImg) {
          gsap.to(heroImg, {
            yPercent: 18,
            ease: 'none',
            scrollTrigger: {
              trigger: heroImg,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });

      ScrollTrigger.refresh();
    };

    // Delay to let preloader exit
    const t = setTimeout(init, 2400);

    return () => {
      clearTimeout(t);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      mm.revert();
    };
  }, []);
}
