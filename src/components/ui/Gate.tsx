import React, { useEffect, useState } from 'react';

/**
 * A brief hold while the fonts and the first photograph land. It says
 * something instead of spinning, and it lets go after 1.6 s regardless.
 */
export const Gate: React.FC<{ ready: boolean }> = ({ ready }) => {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => setGone(true), 900);
    return () => window.clearTimeout(t);
  }, [ready]);

  if (gone) return null;

  return (
    <div className="gate" data-ready={ready ? 'true' : 'false'} aria-hidden={ready}>
      <div className="gate-inner">
        <span className="gate-figure">Jazean</span>
        <span className="t-data-xs" style={{ color: 'var(--mist-500)' }}>
          Putting the kettle on
        </span>
      </div>
      <span className="gate-line" />
    </div>
  );
};
