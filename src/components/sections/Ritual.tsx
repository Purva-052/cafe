import React, { useState } from 'react';

const STAGES = [
  {
    num: '01',
    name: 'Selection',
    arabicName: 'الانتقاء',
    copy: 'On the slope at dawn, only the deepest red cherries are chosen by hand. A skilled picker selects 3–5 kg per day. Machines cannot taste.',
  },
  {
    num: '02',
    name: 'Processing',
    arabicName: 'المعالجة',
    copy: "Natural sun-drying on raised African beds at altitude. 4–6 weeks. The cherry's own sugars ferment gently into the seed, adding layers no barrel can replicate.",
  },
  {
    num: '03',
    name: 'Roasting',
    arabicName: 'التحميص',
    copy: "Our custom copper drum roasters apply heat in specific profiles matched to each micro-lot. We stop exactly 12 seconds before most roasters do. That's the sweetness.",
  },
  {
    num: '04',
    name: 'Extraction',
    arabicName: 'الاستخلاص',
    copy: '9 bars of pressure. 93°C. 28 seconds. The espresso runs amber then darkens — we stop when it turns brown. Pull a short shot. Drink it immediately.',
  },
];

export const Ritual: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section
      className="relative bg-[#120D0A] py-24 md:py-36 overflow-hidden"
      aria-labelledby="ritual-heading"
    >
      {/* Section label + headline */}
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-5" data-reveal="left">
            <span
              className="block text-[9px] tracking-[0.35em] uppercase text-[#5A504A] mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              03 — The Craft
            </span>
            <h2
              id="ritual-heading"
              className="text-[#EDE8DF] leading-[0.93]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2rem, 4vw, 3.8rem)',
                fontWeight: 400,
                letterSpacing: '-0.02em',
              }}
            >
              Four moments.<br />
              One perfect<br />
              <em style={{ color: '#C4612A' }}>cup.</em>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal="right">
            <p
              className="text-[#9A9088] leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', fontWeight: 300 }}
            >
              We are not obsessive in a performative way. We are precise because imprecision is disrespectful to the farmer who spent a year growing this.
            </p>
          </div>
        </div>
      </div>

      {/* Main interactive content */}
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: stage selectors */}
          <div className="lg:col-span-4 flex flex-col gap-0" data-reveal="left">
            {STAGES.map((stage, i) => (
              <button
                key={stage.num}
                onClick={() => setActive(i)}
                className="group text-left py-6 border-b cursor-pointer transition-all duration-300"
                style={{ borderColor: 'rgba(255,255,255,0.06)' }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="text-[9px] tracking-[0.3em] pt-1 shrink-0 transition-colors"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      color: active === i ? '#C4612A' : '#3A3030',
                    }}
                  >
                    {stage.num}
                  </span>
                  <div>
                    <span
                      className="block transition-colors"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: '1.1rem',
                        color: active === i ? '#EDE8DF' : '#5A504A',
                      }}
                    >
                      {stage.name}
                    </span>
                    <span
                      className="text-[12px]"
                      style={{ fontFamily: "'DM Sans', sans-serif", color: '#3A3030' }}
                    >
                      {stage.arabicName}
                    </span>
                  </div>
                </div>
                {/* Active detail — mobile */}
                {active === i && (
                  <p
                    className="mt-3 ml-8 text-[#9A9088] text-sm leading-relaxed lg:hidden"
                    style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
                  >
                    {stage.copy}
                  </p>
                )}
              </button>
            ))}
          </div>

          {/* Right: crema image + active stage copy */}
          <div className="lg:col-span-7 lg:col-start-6" data-reveal="right">
            <div className="relative rounded-2xl overflow-hidden mb-8 img-zoom" style={{ height: 'clamp(260px, 40vw, 480px)' }}>
              <img
                src="/images/crema-macro.png"
                alt="Espresso crema macro — swirling golden amber patterns"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Stage number overlay */}
              <div
                className="absolute top-6 right-6 text-white/20"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '6rem',
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {STAGES[active].num}
              </div>
            </div>

            {/* Desktop copy */}
            <div className="hidden lg:block">
              <h3
                className="text-[#EDE8DF] mb-4"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 400 }}
              >
                {STAGES[active].name}
              </h3>
              <p
                className="text-[#9A9088] leading-relaxed max-w-md"
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300 }}
              >
                {STAGES[active].copy}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
