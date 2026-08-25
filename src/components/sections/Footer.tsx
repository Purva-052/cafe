import React from 'react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative bg-[#0B0A12] border-t overflow-hidden py-16 md:py-20"
      style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      aria-label="Jazean footer"
    >
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16">

        {/* Top: Logo + tagline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16 pb-12 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div>
            <h2
              className="text-[#EDE8DF] leading-[0.88] mb-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                fontWeight: 400,
                letterSpacing: '-0.02em',
              }}
            >
              JAZEAN
            </h2>
            <p
              className="text-[#5A504A]"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8125rem', fontWeight: 300 }}
            >
              Home of Arabica · جازان
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="#arrival" className="btn-outline text-[10px]">The Café</a>
            <a href="#menu" className="btn-outline text-[10px]">Menu</a>
            <a href="#visit" className="btn-terra text-[10px]">Visit Us</a>
          </div>
        </div>

        {/* Middle: 4-column links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div>
            <span
              className="text-[9px] tracking-[0.3em] uppercase text-[#5A504A] block mb-5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Experience
            </span>
            {['Menu', 'Specialty Coffee', 'Saudi Qahwa', 'Pastries', 'Reserve a Table'].map((l) => (
              <a
                key={l}
                href="#"
                className="block text-[#9A9088] hover:text-[#EDE8DF] text-sm mb-2.5 transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
              >
                {l}
              </a>
            ))}
          </div>
          <div>
            <span
              className="text-[9px] tracking-[0.3em] uppercase text-[#5A504A] block mb-5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Sanctuaries
            </span>
            {['Riyadh DQ', 'AlUla Canyon', 'Jeddah Corniche', 'Private Events', 'Masterclasses'].map((l) => (
              <a
                key={l}
                href="#visit"
                className="block text-[#9A9088] hover:text-[#EDE8DF] text-sm mb-2.5 transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
              >
                {l}
              </a>
            ))}
          </div>
          <div>
            <span
              className="text-[9px] tracking-[0.3em] uppercase text-[#5A504A] block mb-5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Retail
            </span>
            {['Watad Reserve', 'Faifa Highlands', 'Royal Qahwa Blend', 'Gift Bundles', 'Subscriptions'].map((l) => (
              <a
                key={l}
                href="#showcase"
                className="block text-[#9A9088] hover:text-[#EDE8DF] text-sm mb-2.5 transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
              >
                {l}
              </a>
            ))}
          </div>
          <div>
            <span
              className="text-[9px] tracking-[0.3em] uppercase text-[#5A504A] block mb-5"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Journal
            </span>
            {['Origins', 'The Craft', 'Heritage', 'Architecture', 'Sustainability'].map((l) => (
              <a
                key={l}
                href="#"
                className="block text-[#9A9088] hover:text-[#EDE8DF] text-sm mb-2.5 transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom: legal + social */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t"
          style={{ borderColor: 'rgba(255,255,255,0.04)' }}
        >
          <span
            className="text-[#3A3030] text-[10px]"
            style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.1em' }}
          >
            © {year} Jazean Coffee Company · Kingdom of Saudi Arabia
          </span>

          <div className="flex items-center gap-6">
            {['Instagram', 'TikTok', 'Twitter'].map((s) => (
              <a
                key={s}
                href="#"
                className="text-[#5A504A] hover:text-[#EDE8DF] text-[10px] tracking-[0.2em] uppercase transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                aria-label={`Jazean on ${s}`}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Large background wordmark */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(8rem, 18vw, 20rem)',
            color: 'rgba(255,255,255,0.02)',
            letterSpacing: '-0.04em',
            lineHeight: 0.8,
            display: 'block',
            whiteSpace: 'nowrap',
            paddingLeft: '5vw',
          }}
        >
          JAZEAN
        </span>
      </div>
    </footer>
  );
};
