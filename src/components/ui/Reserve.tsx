import React, { useEffect, useRef, useState } from 'react';
import { LOCATIONS } from '../../data/locationData';

const EXPERIENCES = [
  { name: 'Espresso tasting', mins: '45 min' },
  { name: 'Pour-over & filter session', mins: '60 min' },
  { name: 'Qahwa ceremony', mins: '90 min' },
  { name: 'Barista masterclass', mins: '120 min' },
  { name: 'Private group cupping', mins: '2 hrs' },
];

interface ReserveProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * A booking sheet, not a modal card. Same three steps as before — room,
 * experience, details — restated in the system: mono labels, hairline
 * fields, no rounded corners and no colour except the step marker.
 */
export const Reserve: React.FC<ReserveProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [room, setRoom] = useState('');
  const [exp, setExp] = useState('');
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', date: '', party: '2' });

  const sheetRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<Element | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    returnTo.current = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !sheetRef.current) return;
      const nodes = sheetRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea'
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      (returnTo.current as HTMLElement | null)?.focus?.();
    };
  }, [isOpen, onClose]);

  const reset = () => {
    setStep(1);
    setRoom('');
    setExp('');
    setDone(false);
    setForm({ name: '', email: '', date: '', party: '2' });
  };

  if (!isOpen) return null;

  const roomName = LOCATIONS.find((l) => l.id === room)?.city;

  return (
    <div className="reserve-scrim" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={sheetRef}
        className="reserve"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reserve-heading"
      >
        <div className="reserve-bar">
          <span className="t-data-xs" style={{ color: 'var(--mist-500)', letterSpacing: '0.2em' }}>
            {done ? 'Confirmed' : `Step 0${step} / 03`}
          </span>
          <button ref={firstRef} onClick={onClose} className="t-data" style={{ letterSpacing: '0.18em', fontWeight: 600 }}>
            Close
          </button>
        </div>
        <div className="reserve-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${done ? 1 : step / 3})` }} />
        </div>

        <div className="reserve-body">
          {done ? (
            <div className="reserve-done">
              <h2 id="reserve-heading" className="t-voice reserve-head">
                <em>We'll keep the table.</em>
              </h2>
              <p className="t-body">
                A confirmation is on its way to {form.email || 'your inbox'}. If anything
                changes, the room will call you.
              </p>
              <dl className="reserve-summary">
                <div>
                  <dt className="t-data-xs">Room</dt>
                  <dd className="t-data-lg">{roomName}</dd>
                </div>
                <div>
                  <dt className="t-data-xs">Experience</dt>
                  <dd className="t-data-lg">{exp}</dd>
                </div>
                <div>
                  <dt className="t-data-xs">Date</dt>
                  <dd className="t-data-lg tabular">{form.date}</dd>
                </div>
                <div>
                  <dt className="t-data-xs">Party</dt>
                  <dd className="t-data-lg tabular">{form.party}</dd>
                </div>
              </dl>
              <button
                className="act act-solid"
                onClick={() => {
                  reset();
                  onClose();
                }}
              >
                <span>Done</span>
              </button>
            </div>
          ) : (
            <>
              <h2 id="reserve-heading" className="t-terrain reserve-title">
                {step === 1 ? 'Which room' : step === 2 ? 'What for' : 'Your details'}
              </h2>

              {step === 1 && (
                <div className="reserve-options">
                  {LOCATIONS.map((l) => (
                    <button
                      key={l.id}
                      className="reserve-option"
                      onClick={() => {
                        setRoom(l.id);
                        setStep(2);
                      }}
                    >
                      <span className="t-terrain reserve-option-name">{l.city}</span>
                      <span className="t-data-xs reserve-option-note">{l.name}</span>
                      <span className="reserve-option-go" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}

              {step === 2 && (
                <div className="reserve-options">
                  {EXPERIENCES.map((x) => (
                    <button
                      key={x.name}
                      className="reserve-option"
                      onClick={() => {
                        setExp(x.name);
                        setStep(3);
                      }}
                    >
                      <span className="t-terrain reserve-option-name">{x.name}</span>
                      <span className="t-data-xs reserve-option-note tabular">{x.mins}</span>
                      <span className="reserve-option-go" aria-hidden="true" />
                    </button>
                  ))}
                  <button className="mark t-data reserve-back" onClick={() => setStep(1)}>
                    Back
                  </button>
                </div>
              )}

              {step === 3 && (
                <form
                  className="reserve-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setDone(true);
                  }}
                >
                  {[
                    { id: 'r-name', label: 'Name', type: 'text', key: 'name' as const, auto: 'name' },
                    { id: 'r-email', label: 'Email', type: 'email', key: 'email' as const, auto: 'email' },
                    { id: 'r-date', label: 'Date', type: 'date', key: 'date' as const, auto: 'off' },
                    { id: 'r-party', label: 'Party size', type: 'number', key: 'party' as const, auto: 'off' },
                  ].map((f) => (
                    <div key={f.id} className="reserve-field">
                      <label htmlFor={f.id} className="t-data-xs">
                        {f.label}
                      </label>
                      <input
                        id={f.id}
                        type={f.type}
                        required
                        min={f.type === 'number' ? 1 : undefined}
                        autoComplete={f.auto}
                        value={form[f.key]}
                        onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
                      />
                    </div>
                  ))}
                  <div className="reserve-actions">
                    <button type="button" className="mark t-data" onClick={() => setStep(2)}>
                      Back
                    </button>
                    <button type="submit" className="act act-solid">
                      <span>Confirm</span>
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
