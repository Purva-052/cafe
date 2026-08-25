import React from 'react';

export const Arrival: React.FC = () => {
  return (
    <section id="arrival" className="relative bg-[#0B0A12]" aria-labelledby="arrival-heading">
      {/* ── Full-bleed café photo ─────────────────────────── */}
      <div className="relative h-[70vh] md:h-screen overflow-hidden">
        <img
          src="/images/cafe-morning.png"
          alt="Jazean café interior at dawn — mashrabiya shadows on travertine walls"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, transparent 50%, #0B0A12 100%)' }}
        />
        {/* Floating label — editorial style */}
        <div
          className="absolute bottom-12 left-6 md:left-12"
          data-reveal="up"
        >
          <span
            className="block text-[9px] tracking-[0.35em] uppercase text-[#C4612A] mb-2"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            01 — The Café
          </span>
          <p
            className="text-[#EDE8DF] max-w-xs leading-snug"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.2rem, 3vw, 1.8rem)' }}
          >
            Before the city wakes, <em>we already have.</em>
          </p>
        </div>
      </div>

      {/* ── Two-column editorial layout ───────────────────── */}
      <div
        className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start"
      >
        {/* Left: oversized chapter number + headline */}
        <div className="lg:col-span-6">
          <div data-reveal="left">
            <span
              className="block text-[9px] tracking-[0.35em] uppercase text-[#5A504A] mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Riyadh · AlUla · Jeddah
            </span>
            <h2
              id="arrival-heading"
              className="text-[#EDE8DF] leading-[0.95] mb-0"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
                fontWeight: 400,
                letterSpacing: '-0.02em',
              }}
            >
              Not a café.<br />
              <em style={{ color: '#C4612A' }}>A sanctuary</em><br />
              for your hour.
            </h2>
          </div>
        </div>

        {/* Right: body copy + specs */}
        <div className="lg:col-span-5 lg:col-start-8 pt-0 lg:pt-8">
          <div data-reveal="right">
            <p
              className="text-[#9A9088] leading-relaxed mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300 }}
            >
              Three sanctuaries, each designed around a specific quality of light and place. Travertine stone that absorbs heat. Mashrabiya screens that scatter morning sun into patterns across the counter. Copper that gleams and ages.
            </p>
            <p
              className="text-[#9A9088] leading-relaxed mb-12"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300 }}
            >
              We don't serve coffee in a rush. Every order is a small event. A few minutes of genuine craft that belonged entirely to you.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 border-t border-[rgba(255,255,255,0.06)] pt-8">
              {[
                { val: '3', label: 'Sanctuaries' },
                { val: '300+', label: 'Years of heritage' },
                { val: '1,920m', label: 'Peak altitude' },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    className="text-[#EDE8DF] leading-none mb-1"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}
                  >
                    {s.val}
                  </div>
                  <div
                    className="text-[#5A504A] text-[9px] tracking-[0.2em] uppercase"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
