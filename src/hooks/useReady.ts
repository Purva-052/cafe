import { useEffect, useState } from 'react';

/**
 * A real gate: waits on the fonts and the one photograph that must be
 * sharp on arrival, and gives up after 1.6 s so a slow network never
 * holds the page hostage.
 */
export function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setReady(true);
    };
    const cap = window.setTimeout(finish, 1600);

    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    const img = new Image();
    img.src = '/images/hero-mountain-1024.jpg';

    Promise.allSettled([
      fonts ? fonts.ready : Promise.resolve(),
      img.decode ? img.decode() : Promise.resolve(),
    ]).then(() => {
      window.clearTimeout(cap);
      finish();
    });

    return () => window.clearTimeout(cap);
  }, []);
  return ready;
}
