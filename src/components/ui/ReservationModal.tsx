import React, { useState } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import { LOCATIONS } from '../../data/locationData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EXPERIENCES = [
  'Espresso Tasting — 45 min',
  'Pour-Over & Filter Session — 60 min',
  'Qahwa Ceremony — 90 min',
  'Barista Masterclass — 120 min',
  'Private Group Cupping — 2 hrs',
];

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedExp, setSelectedExp] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', date: '', party: '1', notes: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const reset = () => {
    setStep(1); setSelectedLocation(''); setSelectedExp('');
    setSubmitted(false); setForm({ name: '', email: '', date: '', party: '1', notes: '' });
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(5,3,2,0.85)', backdropFilter: 'blur(20px)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Reserve a tasting"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl overflow-hidden"
        style={{ background: '#120D0A', border: '1px solid rgba(255,255,255,0.08)', maxHeight: '90vh', overflowY: 'auto' }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors"
          style={{ background: 'rgba(255,255,255,0.06)', color: '#9A9088' }}
          aria-label="Close reservation modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-8 md:p-10">
          {!submitted ? (
            <>
              {/* Header */}
              <div className="mb-8">
                <span
                  className="text-[9px] tracking-[0.35em] uppercase text-[#C4612A] block mb-2"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Reserve · Step {step} of 3
                </span>
                <h2
                  className="text-[#EDE8DF]"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 400 }}
                >
                  {step === 1 ? 'Choose your sanctuary.' : step === 2 ? 'Choose your experience.' : 'Your details.'}
                </h2>
              </div>

              {/* Step 1: Location */}
              {step === 1 && (
                <div className="flex flex-col gap-3">
                  {LOCATIONS.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => { setSelectedLocation(loc.id); setStep(2); }}
                      className="group text-left p-5 rounded-xl border transition-all cursor-pointer"
                      style={{
                        background: selectedLocation === loc.id ? 'rgba(196,97,42,0.08)' : 'rgba(255,255,255,0.03)',
                        borderColor: selectedLocation === loc.id ? '#C4612A' : 'rgba(255,255,255,0.06)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span
                            className="block text-[#EDE8DF] mb-0.5 group-hover:text-[#C4612A] transition-colors"
                            style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem' }}
                          >
                            {loc.name}
                          </span>
                          <span
                            className="text-[#5A504A] text-xs"
                            style={{ fontFamily: "'DM Sans', sans-serif" }}
                          >
                            {loc.city} · {loc.status}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#5A504A] group-hover:text-[#C4612A] transition-colors" />
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Step 2: Experience */}
              {step === 2 && (
                <div className="flex flex-col gap-3">
                  {EXPERIENCES.map((exp) => (
                    <button
                      key={exp}
                      onClick={() => { setSelectedExp(exp); setStep(3); }}
                      className="group text-left p-4 rounded-xl border transition-all cursor-pointer"
                      style={{
                        background: selectedExp === exp ? 'rgba(196,97,42,0.08)' : 'rgba(255,255,255,0.03)',
                        borderColor: selectedExp === exp ? '#C4612A' : 'rgba(255,255,255,0.06)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="text-[#9A9088] group-hover:text-[#EDE8DF] transition-colors text-sm"
                          style={{ fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {exp}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#5A504A] group-hover:text-[#C4612A] transition-colors shrink-0" />
                      </div>
                    </button>
                  ))}
                  <button
                    onClick={() => setStep(1)}
                    className="text-[#5A504A] hover:text-[#9A9088] text-xs mt-2 transition-colors text-left"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    ← Back
                  </button>
                </div>
              )}

              {/* Step 3: Form */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {[
                    { id: 'name', label: 'Full Name', type: 'text', key: 'name' as const },
                    { id: 'email', label: 'Email Address', type: 'email', key: 'email' as const },
                    { id: 'date', label: 'Preferred Date', type: 'date', key: 'date' as const },
                  ].map((field) => (
                    <div key={field.id}>
                      <label
                        htmlFor={field.id}
                        className="block text-[9px] tracking-[0.25em] uppercase text-[#5A504A] mb-2"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        required
                        value={form[field.key]}
                        onChange={(e) => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                        className="w-full bg-[rgba(255,255,255,0.04)] border text-[#EDE8DF] text-sm rounded-xl px-4 py-3 outline-none focus:border-[#C4612A] transition-colors"
                        style={{ borderColor: 'rgba(255,255,255,0.08)', fontFamily: "'DM Sans', sans-serif" }}
                      />
                    </div>
                  ))}

                  <div className="mt-2 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="btn-outline flex-1 justify-center"
                    >
                      Back
                    </button>
                    <button type="submit" className="btn-terra flex-1 justify-center">
                      Confirm
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            /* Success state */
            <div className="text-center py-8">
              <div className="w-14 h-14 rounded-full bg-[rgba(61,82,64,0.3)] border border-[rgba(125,200,126,0.3)] flex items-center justify-center mx-auto mb-6">
                <Check className="w-6 h-6 text-[#7DC87E]" />
              </div>
              <h2
                className="text-[#EDE8DF] mb-3"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontStyle: 'italic' }}
              >
                We'll see you then.
              </h2>
              <p
                className="text-[#9A9088] text-sm mb-8 leading-relaxed"
                style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
              >
                A confirmation will arrive in your inbox within a few minutes. Your hour is reserved.
              </p>
              <button
                onClick={() => { reset(); onClose(); }}
                className="btn-terra mx-auto"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
