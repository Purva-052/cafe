import React from 'react';
import { JOURNAL_ARTICLES } from '../../data/journalData';

export const PhotoJournal: React.FC = () => {
  return (
    <section
      className="relative bg-[#0B0A12] py-24 md:py-36 overflow-hidden"
      aria-labelledby="journal-heading"
    >
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div data-reveal="left">
            <span
              className="block text-[9px] tracking-[0.35em] uppercase text-[#5A504A] mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              07 — The Journal
            </span>
            <h2
              id="journal-heading"
              className="text-[#EDE8DF] leading-[0.93]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
                fontWeight: 400,
                letterSpacing: '-0.025em',
              }}
            >
              Words from<br />
              <em style={{ color: '#C4612A' }}>the highlands.</em>
            </h2>
          </div>

          <a
            href="#"
            className="btn-outline self-start"
            data-reveal="right"
          >
            All stories →
          </a>
        </div>

        {/* Journal grid — asymmetric */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Feature article — large */}
          <div
            className="lg:col-span-7 group cursor-pointer"
            data-reveal="left"
          >
            <div className="relative rounded-2xl overflow-hidden img-zoom mb-6" style={{ height: 'clamp(280px, 40vw, 500px)' }}>
              <img
                src={JOURNAL_ARTICLES[0].image}
                alt={JOURNAL_ARTICLES[0].title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(11,10,18,0.7) 0%, transparent 60%)' }}
              />
              <span
                className="absolute bottom-6 left-6 text-[9px] tracking-[0.3em] uppercase text-[#C4612A]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {JOURNAL_ARTICLES[0].chapter}
              </span>
            </div>
            <div>
              <h3
                className="text-[#EDE8DF] group-hover:text-[#C4612A] transition-colors mb-3 leading-snug"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)',
                  fontWeight: 400,
                }}
              >
                {JOURNAL_ARTICLES[0].title}
              </h3>
              <p
                className="text-[#5A504A] text-sm leading-relaxed mb-3 max-w-md"
                style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
              >
                {JOURNAL_ARTICLES[0].excerpt}
              </p>
              <span
                className="text-[9px] tracking-[0.25em] uppercase text-[#5A504A]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {JOURNAL_ARTICLES[0].author} · {JOURNAL_ARTICLES[0].readTime}
              </span>
            </div>
          </div>

          {/* Secondary 3 small cards */}
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-8" data-reveal="right">
            {JOURNAL_ARTICLES.slice(1, 4).map((art) => (
              <div key={art.id} className="group cursor-pointer flex gap-4 items-start">
                <div
                  className="relative rounded-xl overflow-hidden shrink-0 img-zoom"
                  style={{ width: '80px', height: '80px' }}
                >
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span
                    className="text-[8px] tracking-[0.25em] uppercase text-[#C4612A] block mb-1"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {art.chapter}
                  </span>
                  <h3
                    className="text-[#EDE8DF] group-hover:text-[#C4612A] transition-colors text-sm leading-snug mb-1 line-clamp-2"
                    style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
                  >
                    {art.title}
                  </h3>
                  <span
                    className="text-[#5A504A] text-[9px]"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {art.readTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
