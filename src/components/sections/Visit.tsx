import React from 'react';
import { LOCATIONS } from '../../data/locationData';
import { StationMark, Strata } from '../ui/Bits';
import { Plate } from '../ui/Plate';

const PLATES: Record<string, { name: string; alt: string }> = {
  'riyadh-dq': { name: 'hero-interior', alt: 'The Riyadh room — stone, copper and long tables' },
  'alula-old-town': { name: 'alula-sanctuary', alt: 'The AlUla room set against red sandstone' },
  'jeddah-corniche': { name: 'cafe-morning', alt: 'The Jeddah room in early morning light' },
};

/**
 * 06 — VISIT
 *
 * Three rooms, all three shown at once. A tab switcher would hide two
 * thirds of the practical information behind an interaction, which is
 * exactly the wrong trade at the bottom of a page someone is reading
 * because they are trying to work out where to go.
 */
export const Visit: React.FC<{ onOpenReservation: () => void }> = ({ onOpenReservation }) => (
  <section id="visit" data-ground="warm" className="visit" aria-labelledby="visit-heading">
    <div className="column-rules" aria-hidden="true" />

    <div className="visit-inner shell">
      <div className="visit-head">
        <div>
          <StationMark index="06" label="Three rooms" />
          <Strata id="visit-heading" as="h2" size="massif" lines={['Come', 'and sit']} />
        </div>
        <div className="visit-head-side">
          <p className="t-body">
            Each room is built around the light it gets. Walk in any time; book if you
            want the cupping table, a masterclass or a big group.
          </p>
          <button className="act" onClick={onOpenReservation} style={{ color: 'var(--fg)' }}>
            <span>Book a table</span>
          </button>
        </div>
      </div>

      <div className="visit-rooms">
        {LOCATIONS.map((loc) => {
          const plate = PLATES[loc.id];
          return (
            <article key={loc.id} className="visit-room">
              <header className="visit-room-head">
                <h3 className="t-terrain visit-city">{loc.city}</h3>
                <p className="t-voice visit-room-name">{loc.name}</p>
                <p className="t-data-xs visit-room-ar" lang="ar" dir="rtl">
                  {loc.arabicName}
                </p>
              </header>

              {plate && (
                <Plate
                  name={plate.name}
                  alt={plate.alt}
                  ratio="3 / 2"
                  grade="warm"
                  wipe="down"
                  sizes="(max-width: 767px) 92vw, 30vw"
                  className="visit-plate"
                />
              )}

              <dl className="visit-spec">
                <div>
                  <dt className="t-data-xs">Address</dt>
                  <dd className="t-data-lg">{loc.address}</dd>
                </div>
                <div>
                  <dt className="t-data-xs">Hours</dt>
                  <dd className="t-data-lg">{loc.hours}</dd>
                </div>
                <div>
                  <dt className="t-data-xs">Telephone</dt>
                  <dd className="t-data-lg">
                    <a href={`tel:${loc.phone.replace(/\s/g, '')}`} className="mark">
                      {loc.phone}
                    </a>
                  </dd>
                </div>
              </dl>

              <ul className="visit-tags">
                {loc.highlights.map((h) => (
                  <li key={h} className="t-data-xs">
                    {h}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);
