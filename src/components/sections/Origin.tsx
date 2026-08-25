import React from 'react';

export const Origin: React.FC = () => {
  return (
    <section
      id="origin"
      className="relative bg-[#0F0A07] py-24 md:py-36 overflow-hidden"
      aria-labelledby="origin-heading"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(196,97,42,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16">
        {/* Full-bleed farmer image — breaks the column */}
        <div
          className="relative rounded-2xl overflow-hidden mb-20 img-zoom"
          data-reveal="scale"
          style={{ height: 'clamp(280px, 50vw, 650px)' }}
        >
          <img
            src="/images/farmer-highlands.png"
            alt="Saudi coffee farmer examining ripe cherries in the Jazan highlands at sunrise"
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to right, rgba(15,10,7,0.5) 0%, transparent 60%)' }}
          />
          {/* Overlaid quote */}
          <div className="absolute bottom-8 left-8 md:left-12 max-w-sm">
            <p
              className="text-[#EDE8DF] mb-3 leading-snug"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
                fontStyle: 'italic',
              }}
            >
              "Our ancestors carved these terraces by hand. Every cherry matures in slow perfection."
            </p>
            <span
              className="text-[#9A9088] text-[10px] tracking-[0.25em] uppercase"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Faisal Al-Jazani · Master Agronomist
            </span>
          </div>
        </div>

        {/* Two column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-4" data-reveal="left">
            <span
              className="block text-[9px] tracking-[0.35em] uppercase text-[#5A504A] mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              04 — Origins
            </span>
            <h2
              id="origin-heading"
              className="text-[#EDE8DF] leading-[0.93]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 400,
                letterSpacing: '-0.02em',
              }}
            >
              The Terraces<br />
              of <em style={{ color: '#C4612A' }}>Jazan</em>.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6" data-reveal="right">
            <p
              className="text-[#9A9088] leading-relaxed mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300 }}
            >
              In Saudi Arabia's southwestern highlands, the Jazan mountains create a microclimate unlike anywhere else in the Arabian Peninsula. Annual rainfall that feeds cloud-level terraces. Temperatures that drop enough at night to stress the coffee plant — and stress, in coffee, creates complexity.
            </p>
            <p
              className="text-[#9A9088] leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300 }}
            >
              Wild Arabica trees have grown here for over 300 years — before specialty coffee was a category. We simply arrived to tell the story it was already trying to tell.
            </p>

            {/* Mountain data */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              {[
                { peak: 'Watad', elev: '1,850m', notes: 'Natural Anaerobic · Berry · Honey' },
                { peak: 'Faifa', elev: '1,920m', notes: 'Sun-Dried · Floral · Almond' },
                { peak: 'Khayalah', elev: '1,700m', notes: 'Washed · Caramel · Clean' },
              ].map((m) => (
                <div key={m.peak} className="border-t border-[rgba(255,255,255,0.06)] pt-4">
                  <span
                    className="block text-[#EDE8DF] mb-0.5"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem' }}
                  >
                    {m.peak}
                  </span>
                  <span
                    className="block text-[#C4612A] text-sm mb-2"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {m.elev}
                  </span>
                  <span
                    className="text-[#5A504A] text-[9px] leading-relaxed"
                    style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.05em' }}
                  >
                    {m.notes}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
