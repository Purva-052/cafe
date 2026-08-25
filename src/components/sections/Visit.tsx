import React, { useState } from 'react';
import { MapPin, Clock, Phone, ArrowRight } from 'lucide-react';
import { LOCATIONS } from '../../data/locationData';

interface VisitProps {
  onOpenReservation: () => void;
}

const LOCATION_IMGS: Record<string, string> = {
  'riyadh-dq': '/images/cafe-morning.png',
  'alula-old-town': '/images/alula-sanctuary.png',
  'jeddah-corniche': '/images/pour-over.png',
};

export const Visit: React.FC<VisitProps> = ({ onOpenReservation }) => {
  const [active, setActive] = useState(0);
  const loc = LOCATIONS[active];

  return (
    <section
      id="visit"
      className="relative bg-[#0D0B09] py-24 md:py-36 overflow-hidden"
      aria-labelledby="visit-heading"
    >
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div data-reveal="left">
            <span
              className="block text-[9px] tracking-[0.35em] uppercase text-[#5A504A] mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              08 — Find Us
            </span>
            <h2
              id="visit-heading"
              className="text-[#EDE8DF] leading-[0.92]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2.5rem, 5vw, 5rem)',
                fontWeight: 400,
                letterSpacing: '-0.025em',
              }}
            >
              Choose your<br />
              <em style={{ color: '#C4612A' }}>hour.</em>
            </h2>
          </div>

          <button
            onClick={onOpenReservation}
            className="btn-terra self-start md:self-auto"
            data-reveal="right"
          >
            Reserve a Tasting
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Location selector tabs */}
        <div className="flex gap-2 mb-10 overflow-x-auto no-scrollbar pb-1" role="tablist">
          {LOCATIONS.map((l, i) => (
            <button
              key={l.id}
              onClick={() => setActive(i)}
              role="tab"
              aria-selected={active === i}
              className="cursor-pointer shrink-0 px-5 py-2.5 rounded-full text-[10px] tracking-[0.18em] uppercase transition-all duration-300"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                background: active === i ? '#C4612A' : 'rgba(255,255,255,0.04)',
                color: active === i ? 'white' : '#9A9088',
                border: `1px solid ${active === i ? '#C4612A' : 'rgba(255,255,255,0.06)'}`,
              }}
            >
              {l.city}
            </button>
          ))}
        </div>

        {/* Location detail panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Image */}
          <div
            className="lg:col-span-7 relative rounded-2xl overflow-hidden img-zoom"
            style={{ height: 'clamp(280px, 40vw, 520px)' }}
          >
            <img
              src={LOCATION_IMGS[loc.id] ?? '/images/cafe-morning.png'}
              alt={loc.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(13,11,9,0.7) 0%, transparent 50%)' }}
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <span
                  className="block text-[#EDE8DF] mb-0.5"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem' }}
                >
                  {loc.name}
                </span>
                <span
                  className="text-[#9A9088] text-[9px] tracking-[0.2em] uppercase"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {loc.arabicName}
                </span>
              </div>
              <span
                className="px-3 py-1 rounded-full text-[8px] tracking-[0.2em] uppercase"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  background: loc.status === 'Open Today' ? 'rgba(61,82,64,0.7)' : 'rgba(184,131,74,0.3)',
                  color: loc.status === 'Open Today' ? '#7DC87E' : '#D4A853',
                  border: `1px solid ${loc.status === 'Open Today' ? 'rgba(125,200,126,0.3)' : 'rgba(212,168,83,0.3)'}`,
                }}
              >
                {loc.status}
              </span>
            </div>
          </div>

          {/* Location info */}
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-6">
            <div>
              <p
                className="text-[#9A9088] leading-relaxed mb-8"
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', fontWeight: 300 }}
              >
                {loc.tagline}
              </p>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <MapPin className="w-4 h-4 text-[#C4612A] shrink-0 mt-0.5" />
                  <span
                    className="text-[#5A504A] text-sm leading-relaxed"
                    style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
                  >
                    {loc.address}
                  </span>
                </div>
                <div className="flex gap-3">
                  <Clock className="w-4 h-4 text-[#C4612A] shrink-0 mt-0.5" />
                  <span
                    className="text-[#5A504A] text-sm leading-relaxed"
                    style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
                  >
                    {loc.hours}
                  </span>
                </div>
                <div className="flex gap-3">
                  <Phone className="w-4 h-4 text-[#C4612A] shrink-0 mt-0.5" />
                  <a
                    href={`tel:${loc.phone}`}
                    className="text-[#5A504A] hover:text-[#EDE8DF] text-sm transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {loc.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="border-t border-[rgba(255,255,255,0.06)] pt-6">
              <span
                className="text-[9px] tracking-[0.3em] uppercase text-[#5A504A] block mb-4"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                At this location
              </span>
              <div className="flex flex-wrap gap-2">
                {loc.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-3 py-1.5 text-[9px] tracking-[0.15em] uppercase text-[#9A9088] rounded-full"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Walk-in note */}
        <div className="mt-16 pt-8 border-t border-[rgba(255,255,255,0.06)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" data-reveal="up">
          <p
            className="text-[#5A504A] text-sm"
            style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
          >
            Walk-ins always welcome for espresso and filter. Private tastings &amp; masterclasses require a reservation.
          </p>
          <span
            className="text-[9px] tracking-[0.3em] uppercase text-[#C4612A]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            No jacket required. Just curiosity.
          </span>
        </div>
      </div>
    </section>
  );
};
