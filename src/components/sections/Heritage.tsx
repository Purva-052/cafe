import React from 'react';

export const Heritage: React.FC = () => {
  return (
    <section
      id="heritage"
      className="relative bg-[#EDE8DF] py-24 md:py-36 overflow-hidden"
      aria-labelledby="heritage-heading"
    >
      {/* LIGHT SECTION — complete tonal contrast from rest of site */}

      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* Left: photograph */}
          <div className="lg:col-span-6 relative" data-reveal="left">
            <div className="relative rounded-2xl overflow-hidden img-zoom">
              <img
                src="/images/qahwa-ceremony.png"
                alt="Traditional Saudi Qahwa being poured from a brass dallah"
                className="w-full object-cover"
                style={{ height: 'clamp(350px, 55vw, 700px)' }}
                loading="lazy"
              />
            </div>
            {/* Offset caption tag */}
            <div
              className="absolute -bottom-4 -right-4 md:-right-8 bg-[#C4612A] text-white px-5 py-3 rounded-xl"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '9px',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
              }}
            >
              UNESCO Heritage · Saudi Qahwa
            </div>
          </div>

          {/* Right: copy */}
          <div className="lg:col-span-5 lg:col-start-8" data-reveal="right">
            <span
              className="block text-[9px] tracking-[0.35em] uppercase mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif", color: '#6B5E50' }}
            >
              05 — The Heritage
            </span>

            <h2
              id="heritage-heading"
              className="leading-[0.93] mb-8"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2rem, 4vw, 3.8rem)',
                fontWeight: 400,
                letterSpacing: '-0.02em',
                color: '#1A1208',
              }}
            >
              Before it was<br />
              specialty coffee,<br />
              it was <em style={{ color: '#C4612A' }}>Qahwa.</em>
            </h2>

            <p
              className="leading-relaxed mb-6"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300, color: '#6B5E50' }}
            >
              Saudi Qahwa is not a product. It is an act of hospitality so fundamental that UNESCO recognised it as Intangible Cultural Heritage in 2015. A cup offered to a guest. A cup shared at arrivals and departures.
            </p>
            <p
              className="leading-relaxed mb-10"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', fontWeight: 300, color: '#6B5E50' }}
            >
              Our Qahwa is brewed from a light golden roast of Jazan Arabica with green cardamom, saffron threads from Taif, and the memory of every cup that came before.
            </p>

            {/* Ingredients */}
            <div
              className="space-y-3 border-t pt-8"
              style={{ borderColor: 'rgba(26,18,8,0.1)' }}
            >
              {['Light Golden Roast Arabica · Jazan', 'Green Cardamom · Hand Sorted', 'Saffron Threads · Taif', 'Served with Organic Sukari Dates'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="w-1 h-1 rounded-full bg-[#C4612A] shrink-0" />
                  <span
                    className="text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, color: '#6B5E50' }}
                  >
                    {item}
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
