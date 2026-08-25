import React from 'react';
import { Plate } from '../ui/Plate';
import { StationMark } from '../ui/Bits';

const COMPONENTS = [
  ['Arabica, light golden roast', 'Roasted here'],
  ['Green cardamom', 'Cracked to order'],
  ['Saffron threads', 'A pinch, no more'],
  ['Sukari dates', 'On the side'],
];

/**
 * 05 — QAHWA
 *
 * The one place the page inverts. Everything else is dark, condensed and
 * busy; the qahwa service is the calm thing we do slowly, so it gets
 * paper, serif, brass and considerably more air than it strictly needs.
 * The contrast is doing the work — there is barely any content here.
 */
export const Qahwa: React.FC = () => (
  <section id="qahwa" data-ground="light" className="qahwa" aria-labelledby="qahwa-heading">
    <div className="qahwa-grid shell">
      <div className="qahwa-plate-wrap">
        <span className="qahwa-frame" aria-hidden="true" />
        <Plate
          name="qahwa-ceremony"
          alt="Saudi qahwa poured from a brass dallah into a small handleless cup, dates beside it"
          ratio="4 / 5"
          grade="warm"
          wipe="down"
          grain={false}
          sizes="(max-width: 1023px) 88vw, 38vw"
          className="qahwa-plate"
        />
      </div>

      <div className="qahwa-text">
        <StationMark index="05" label="The house service" />

        <h2 id="qahwa-heading" className="t-voice qahwa-head" data-mask>
          <span className="mask-line">
            <span>Sit down and</span>
          </span>
          <span className="mask-line">
            <span>
              the <em className="qahwa-em">qahwa</em> arrives.
            </span>
          </span>
        </h2>

        <p className="t-body t-body-wide qahwa-body">
          Light golden roast rather than dark, poured from the dallah at the table, with
          dates on the side. It is not on the bill and it is not a performance — it is
          simply what happens when someone sits down.
        </p>

        <dl className="qahwa-list">
          {COMPONENTS.map(([name, note]) => (
            <div key={name} className="qahwa-item">
              <dt className="qahwa-item-name">{name}</dt>
              <dd className="t-data-xs qahwa-item-note">{note}</dd>
            </div>
          ))}
        </dl>

        <p className="t-data-xs qahwa-foot">
          القهوة العربية &nbsp;·&nbsp; Served all day, at every table
        </p>
      </div>
    </div>
  </section>
);
