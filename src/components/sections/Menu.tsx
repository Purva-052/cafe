import React, { useRef, useState } from 'react';
import { MENU_ITEMS, MENU_CATEGORIES, type MenuItem } from '../../data/menuData';
import { CATEGORY_ART } from '../../data/site';
import { StationMark, Strata } from '../ui/Bits';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/**
 * 02 — MENU
 *
 * The list stays a plain, readable list; the picture does the work.
 * One sticky panel answers whatever you are pointing at — the category
 * you picked, or the single line you happen to be hovering — so browsing
 * the menu shows you the food instead of describing it. On touch the
 * panel becomes the category's own photograph and each row opens in place.
 */
export const Menu: React.FC<{ onOpenReservation: () => void }> = ({ onOpenReservation }) => {
  const [category, setCategory] = useState<string>('all');
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState<MenuItem | null>(null);
  const wide = useMediaQuery('(min-width: 1024px)');
  const listRef = useRef<HTMLDivElement>(null);

  const items =
    category === 'all' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === category);

  const art = CATEGORY_ART[category] ?? CATEGORY_ART.all;
  const shown = wide && hover
    ? { plate: hover.plate, alt: hover.plateAlt, caption: hover.name }
    : { plate: art.plate, alt: art.alt, caption: art.line };

  return (
    <section id="menu" data-ground="ember" className="menu" aria-labelledby="menu-heading">
      <div className="column-rules" aria-hidden="true" />

      <div className="menu-inner shell">
        <div className="menu-head">
          <div>
            <StationMark index="02" label="All day, every day" />
            <Strata id="menu-heading" as="h2" size="massif" lines={['The', 'menu']} />
          </div>
          <p className="t-body menu-intro">
            Everything is made to order. Roasts and brew methods move with the season, so
            treat this as today’s list rather than a contract.
          </p>
        </div>

        <div className="menu-filters-wrap">
          <div className="menu-filters" role="tablist" aria-label="Menu categories">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={category === cat.id}
                onClick={() => {
                  setCategory(cat.id);
                  // Never leave a row from another category hanging open.
                  setOpen(null);
                }}
                className="mark t-data"
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <p className="t-data-xs menu-legend">
          <span className="menu-flag-dot" aria-hidden="true" /> House favourite
        </p>

        <div className="menu-body">
          <div
            ref={listRef}
            className="menu-list"
            onMouseLeave={() => setHover(null)}
            key={category}
          >
            {items.map((item, i) => {
              const isOpen = open === item.id;
              return (
                <article
                  key={item.id}
                  className="menu-row"
                  data-open={isOpen}
                  style={{ ['--row' as string]: i }}
                  onMouseEnter={() => setHover(item)}
                >
                  <button
                    className="menu-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`detail-${item.id}`}
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    onFocus={() => setHover(item)}
                  >
                    <span className="menu-name-wrap">
                      <span className="t-terrain menu-name">{item.name}</span>
                      <span className="t-voice menu-arabic" lang="ar" dir="rtl">
                        {item.arabicName}
                      </span>
                      {item.isSignature && (
                        <span className="menu-flag" title="House favourite">
                          <span className="menu-flag-dot" aria-hidden="true" />
                          <span className="sr-only">House favourite</span>
                        </span>
                      )}
                    </span>

                    <span className="t-data-xs menu-notes">
                      {item.notes.slice(0, 2).join(' · ')}
                    </span>

                    <span className="t-data-lg menu-price tabular">{item.price}</span>
                    <span className="menu-plus" aria-hidden="true" />
                  </button>

                  <div id={`detail-${item.id}`} className="menu-detail" hidden={!isOpen}>
                    <p className="t-body menu-detail-copy">{item.description}</p>
                    <dl className="menu-detail-spec">
                      {item.origin && (
                        <div>
                          <dt className="t-data-xs">Origin</dt>
                          <dd className="t-data-lg">{item.origin}</dd>
                        </div>
                      )}
                      {item.process && (
                        <div>
                          <dt className="t-data-xs">Method</dt>
                          <dd className="t-data-lg">{item.process}</dd>
                        </div>
                      )}
                      <div>
                        <dt className="t-data-xs">Tastes like</dt>
                        <dd className="t-data-lg">{item.notes.join(' · ')}</dd>
                      </div>
                      {item.isSignature && (
                        <div>
                          <dt className="t-data-xs">Note</dt>
                          <dd className="t-data-lg">One of the house favourites</dd>
                        </div>
                      )}
                    </dl>
                    {!wide && (
                      <img
                        className="menu-detail-plate"
                        src={`/images/${item.plate}-512.jpg`}
                        alt={item.plateAlt}
                        loading="lazy"
                        decoding="async"
                        width={512}
                        height={512}
                      />
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="menu-art" aria-hidden="true">
            <div className="menu-art-sticky">
              <figure className="menu-art-plate grain" key={shown.plate}>
                <img
                  src={`/images/${shown.plate}-1024.jpg`}
                  srcSet={`/images/${shown.plate}-512.jpg 512w, /images/${shown.plate}-1024.jpg 1024w`}
                  sizes="(max-width: 1023px) 92vw, 34vw"
                  alt=""
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <p className="menu-art-cap t-voice t-voice-sm" key={shown.caption}>
                {shown.caption}
              </p>
            </div>
          </aside>
        </div>

        <div className="menu-foot">
          <p className="t-data menu-foot-note">
            Walk in for coffee and pastry. Tastings and masterclasses need a booking.
          </p>
          <button className="act" onClick={onOpenReservation} style={{ color: 'var(--fg)' }}>
            <span>Book a table</span>
          </button>
        </div>
      </div>
    </section>
  );
};
