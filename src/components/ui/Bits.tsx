import React from 'react';

/** The recurring field-note unit: index, name, rule. */
export const StationMark: React.FC<{
  index?: string;
  label: string;
  className?: string;
  rule?: boolean;
}> = ({ index, label, className = '', rule = true }) => (
  <div className={`station t-data ${className}`}>
    {index && <span className="regmark" aria-hidden="true" />}
    <span>
      {index && <span className="station-index">{index} </span>}
      {label}
    </span>
    {rule && <span className="station-line" aria-hidden="true" />}
  </div>
);

/** Headline set as strata: each line rises out of its own mask. */
export const Strata: React.FC<{
  lines: React.ReactNode[];
  as?: 'h1' | 'h2' | 'h3';
  size?: 'strata' | 'massif' | 'ridge' | 'spur';
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}> = ({ lines, as: Tag = 'h2', size = 'massif', id, className = '', style }) => (
  <Tag id={id} className={`t-terrain t-${size} ${className}`} style={style} data-mask>
    {lines.map((line, i) => (
      <span className="mask-line" key={i}>
        <span>{line}</span>
      </span>
    ))}
  </Tag>
);

/** A measurement that counts on arrival, because it is a measurement. */
export const Readout: React.FC<{
  value: number;
  unit?: string;
  decimals?: number;
  group?: boolean;
  className?: string;
}> = ({ value, unit, decimals = 0, group = false, className = '' }) => (
  <span className={`tabular ${className}`}>
    <span
      data-count
      data-count-to={value}
      data-count-from={0}
      data-count-decimals={decimals}
      data-count-group={group ? 'true' : 'false'}
    >
      0
    </span>
    {unit && (
      <span
        className="t-data"
        style={{ marginLeft: '0.4em', verticalAlign: 'baseline', color: 'var(--fg-faint)' }}
      >
        {unit}
      </span>
    )}
  </span>
);
