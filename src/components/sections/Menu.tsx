import React, { useState } from 'react';
import { MENU_ITEMS, MENU_CATEGORIES, type MenuItem } from '../../data/menuData';

interface MenuProps {
  onSelectItem: (item: MenuItem) => void;
  onOpenReservation: () => void;
}

export const Menu: React.FC<MenuProps> = ({ onSelectItem }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filtered = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(i => i.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative bg-[#120D0A] py-24 md:py-32"
      aria-labelledby="menu-heading"
    >
      {/* Subtle top gradient from previous section */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0B0A12] to-transparent pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 xl:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div data-reveal="left">
            <span
              className="block text-[9px] tracking-[0.35em] uppercase text-[#5A504A] mb-4"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              02 — The Menu
            </span>
            <h2
              id="menu-heading"
              className="text-[#EDE8DF] leading-[0.92]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
                fontWeight: 400,
                letterSpacing: '-0.025em',
              }}
            >
              What would you<br />
              like at <em style={{ color: '#C4612A' }}>this hour?</em>
            </h2>
          </div>

          {/* Category filter — horizontal pill row */}
          <div className="overflow-x-auto no-scrollbar" data-reveal="right">
            <div className="flex items-center gap-2 min-w-max pb-1">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="cursor-pointer transition-all duration-300 px-4 py-2 rounded-full text-[10px] tracking-[0.18em] uppercase whitespace-nowrap"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    background: activeCategory === cat.id ? '#C4612A' : 'rgba(255,255,255,0.05)',
                    color: activeCategory === cat.id ? 'white' : '#9A9088',
                    border: `1px solid ${activeCategory === cat.id ? '#C4612A' : 'rgba(255,255,255,0.08)'}`,
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu items — editorial list style */}
        <div className="divide-y divide-[rgba(255,255,255,0.06)]" data-reveal="stagger">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-[rgba(255,255,255,0.02)] transition-colors -mx-4 px-4 rounded-xl"
              onClick={() => onSelectItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectItem(item)}
              aria-label={`View details for ${item.name}`}
            >
              {/* Left: name + arabicName */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap mb-1">
                  <span
                    className="text-[#EDE8DF] group-hover:text-[#C4612A] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1rem, 2.5vw, 1.4rem)' }}
                  >
                    {item.name}
                  </span>
                  <span
                    className="text-[#5A504A] text-sm"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {item.arabicName}
                  </span>
                  {item.isSignature && (
                    <span
                      className="px-2 py-0.5 text-[8px] tracking-[0.25em] uppercase text-[#B8834A] border border-[rgba(184,131,74,0.3)] rounded-full"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Signature
                    </span>
                  )}
                </div>
                <p
                  className="text-[#5A504A] text-sm leading-relaxed line-clamp-1 max-w-xl"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
                >
                  {item.description}
                </p>
              </div>

              {/* Center: tasting notes */}
              <div className="hidden md:flex flex-wrap gap-1.5 max-w-[280px]">
                {item.notes.slice(0, 3).map((note) => (
                  <span
                    key={note}
                    className="text-[8px] tracking-[0.18em] uppercase px-2.5 py-1 rounded-full text-[#9A9088] bg-[rgba(255,255,255,0.04)]"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {note}
                  </span>
                ))}
              </div>

              {/* Right: price + arrow */}
              <div className="flex items-center gap-6 shrink-0">
                <span
                  className="text-[#EDE8DF]"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem' }}
                >
                  {item.price}
                </span>
                <span className="w-8 h-8 rounded-full flex items-center justify-center border border-[rgba(255,255,255,0.1)] group-hover:border-[#C4612A] group-hover:bg-[#C4612A] transition-all text-[#9A9088] group-hover:text-white">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 pt-8 border-t border-[rgba(255,255,255,0.06)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" data-reveal="up">
          <p
            className="text-[#5A504A] text-xs leading-relaxed max-w-sm"
            style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
          >
            All espresso is extracted to order. Brew methods and roast profiles change seasonally with each harvest.
          </p>
          <span
            className="text-[9px] tracking-[0.3em] uppercase text-[#5A504A]"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Menu updates · Spring 2026
          </span>
        </div>
      </div>
    </section>
  );
};
