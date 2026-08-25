import React from 'react';
import { HOUSE_COFFEES, EXTRACTION } from '../../data/site';
import { Plate } from '../ui/Plate';
import { StationMark, Strata, Readout } from '../ui/Bits';

/**
 * 04 — OUR COFFEE
 *
 * Three bags, presented as an editorial spread rather than a shop grid:
 * alternating sides, no cards, no shadows. The extraction figures sit
 * underneath as a small band of house character — this is how the shot is
 * pulled, stated plainly, because people who care will care.
 */
export const Coffee: React.FC = () => (
  <section id="coffee" data-ground="mid" className="coffee" aria-labelledby="coffee-heading">
    <div className="column-rules" aria-hidden="true" />

    <div className="coffee-inner shell">
      <div className="coffee-head">
        <div>
          <StationMark index="04" label="Roasted for the counter" />
          <Strata id="coffee-heading" as="h2" size="massif" lines={['Our', 'coffee']} />
        </div>
        <p className="t-body coffee-intro">
          Three we roast every week. You can drink them here or take a bag home — same
          coffee, same week, no separate retail blend.
        </p>
      </div>

      <div className="coffee-list">
        {HOUSE_COFFEES.map((c, i) => (
          <article key={c.id} className="coffee-row" data-flip={i % 2 === 1}>
            <Plate
              name={c.plate}
              alt={c.plateAlt}
              ratio="5 / 4"
              grade={i === 0 ? 'hot' : 'warm'}
              wipe={i % 2 === 1 ? 'right' : 'left'}
              sizes="(max-width: 767px) 92vw, 42vw"
              className="coffee-plate"
            />
            <div className="coffee-meta">
              <h3 className="t-terrain coffee-name">{c.name}</h3>
              <p className="t-voice coffee-arabic" lang="ar" dir="rtl">
                {c.arabic}
              </p>
              <p className="t-body coffee-blurb">{c.blurb}</p>
              <dl className="coffee-spec">
                <div>
                  <dt className="t-data-xs">Roast</dt>
                  <dd className="t-data-lg">{c.roast}</dd>
                </div>
                <div>
                  <dt className="t-data-xs">Tastes like</dt>
                  <dd className="t-data-lg">{c.notes.join(' · ')}</dd>
                </div>
                <div>
                  <dt className="t-data-xs">Bag</dt>
                  <dd className="t-data-lg tabular">
                    {c.weight} · {c.price}
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>

      <div className="coffee-standard">
        <p className="t-voice t-voice-md coffee-standard-line">
          <em>Every espresso, the same way:</em>
        </p>
        <div className="coffee-figures">
          {EXTRACTION.map((f) => (
            <div key={f.label} className="coffee-figure">
              <span className="t-data-xs coffee-figure-label">{f.label}</span>
              <span className="coffee-figure-value">
                <Readout value={f.value} decimals={f.decimals} />
                <span className="coffee-figure-unit">{f.unit}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
