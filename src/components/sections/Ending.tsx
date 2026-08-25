import React from 'react';
import { STATIONS } from '../../data/site';

/**
 * ENDING
 *
 * The wordmark is finally allowed to be the biggest thing on the page,
 * cropped by the bottom edge because there is nothing after it. No
 * four-column link farm — a café does not need a sitemap.
 */
export const Ending: React.FC = () => (
  <footer data-ground="warm" className="ending" aria-label="Site footer">
    <div className="ending-inner shell">
      <div className="ending-top">
        <span className="t-data-xs ending-mark">
          <span className="regmark" aria-hidden="true" /> Open every day
        </span>
        <p className="t-voice ending-line">
          <em>The kettle is already on.</em>
        </p>
      </div>

      <nav className="ending-nav" aria-label="Sections">
        {STATIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="mark t-data">
            {s.label}
          </a>
        ))}
      </nav>

      <div className="ending-meta">
        <span className="t-data-xs">© {new Date().getFullYear()} Jazean Coffee Company</span>
        <span className="t-data-xs">Jazan · Riyadh · AlUla · Jeddah</span>
        <div className="ending-social">
          {['Instagram', 'TikTok', 'X'].map((s) => (
            <a key={s} href="#" className="mark t-data-xs" aria-label={`Jazean on ${s}`}>
              {s}
            </a>
          ))}
        </div>
      </div>
    </div>

    <div className="ending-wordmark" aria-hidden="true">
      <span>Jazean</span>
    </div>
  </footer>
);
