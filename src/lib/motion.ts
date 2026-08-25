import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isCoarse = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

export const EASE = 'expo.out';

/** Split a string into per-line spans wrapped in overflow-hidden masks. */
export function maskLines(lines: string[]) {
  return lines;
}

export { gsap, ScrollTrigger };
