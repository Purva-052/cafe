import React from 'react';

const PRODUCTS = [
  {
    id: 'watad-reserve',
    name: 'Watad Reserve',
    arabicName: 'جبل وتد',
    weight: '250g',
    price: 'SAR 98',
    roast: 'Natural Anaerobic · Medium',
    notes: ['Wild Berry', 'Dark Honey', 'Bergamot'],
    badge: 'Best Seller',
  },
  {
    id: 'faifa-highlands',
    name: 'Faifa Highlands',
    arabicName: 'جبال فيفاء',
    weight: '250g',
    price: 'SAR 112',
    roast: 'Sun-Dried · Light',
    notes: ['Jasmine', 'Dried Fig', 'Cinnamon'],
    badge: 'Signature',
  },
  {
    id: 'royal-qahwa-blend',
    name: 'Royal Qahwa Blend',
    arabicName: 'القهوة الملكية',
    weight: '250g',
    price: 'SAR 88',
    roast: 'Light Golden Roast',
    notes: ['Cardamom', 'Saffron', 'Dates'],
    badge: 'Heritage',
  },
];

export const Showcase: React.FC = () => {
  return (
    <section
      id="showcase"
      className="relative bg-[#0F0C09] py-24 md:py-36 overflow-hidden"
      aria-labelledby="showcase-heading"
    >
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-6" data-reveal="left">
            <span
              className="block text-[9px] tracking-[0.35em] uppercase text-[#5A504A] mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              06 — The Reserve
            </span>
            <h2
              id="showcase-heading"
              className="text-[#EDE8DF] leading-[0.93]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
                fontWeight: 400,
                letterSpacing: '-0.025em',
              }}
            >
              Take the hour<br />
              <em style={{ color: '#C4612A' }}>home with you.</em>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8" data-reveal="right">
            <p
              className="text-[#9A9088] leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', fontWeight: 300 }}
            >
              Three single-origin micro-lots, roasted weekly and sealed in matte terracotta packaging to preserve peak aroma. Shipped within 48 hours of roast.
            </p>
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-reveal="stagger">
          {PRODUCTS.map((p) => (
            <div
              key={p.id}
              className="group relative flex flex-col border-t border-[rgba(255,255,255,0.06)] pt-8 cursor-pointer"
            >
              {/* Package image */}
              <div
                className="relative rounded-xl overflow-hidden mb-6 img-zoom"
                style={{ height: '240px', background: '#1A1208' }}
              >
                <img
                  src="/images/peaks-package.png"
                  alt={`${p.name} specialty coffee packaging`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Badge */}
                <span
                  className="absolute top-4 left-4 px-3 py-1 text-[8px] tracking-[0.25em] uppercase text-[#EDE8DF] rounded-full"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    background: 'rgba(196,97,42,0.8)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {p.badge}
                </span>
              </div>

              {/* Product info */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <h3
                      className="text-[#EDE8DF] group-hover:text-[#C4612A] transition-colors"
                      style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', fontWeight: 400 }}
                    >
                      {p.name}
                    </h3>
                    <span
                      className="text-[#5A504A] text-xs"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {p.arabicName}
                    </span>
                  </div>
                  <span
                    className="text-[#EDE8DF] shrink-0 ml-4"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem' }}
                  >
                    {p.price}
                  </span>
                </div>

                <span
                  className="text-[#5A504A] text-[10px] tracking-[0.12em] uppercase mb-4 mt-1"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {p.roast} · {p.weight}
                </span>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {p.notes.map((n) => (
                    <span
                      key={n}
                      className="px-2.5 py-1 text-[8px] tracking-[0.15em] uppercase text-[#9A9088] rounded-full"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.06)',
                      }}
                    >
                      {n}
                    </span>
                  ))}
                </div>

                <button
                  className="btn-outline mt-auto self-start"
                  style={{ fontSize: '9px' }}
                  aria-label={`Add ${p.name} to cart`}
                >
                  Add to order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
