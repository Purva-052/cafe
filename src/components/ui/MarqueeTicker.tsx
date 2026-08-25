import React from 'react';
import { Mountain, Flame, Leaf } from 'lucide-react';

const MARQUEE_ITEMS = [
  { text: 'Jazan Specialty Coffee', icon: Flame },
  { text: 'Highland Micro-Lots', icon: Mountain },
  { text: '300 Years of Heritage', icon: Leaf },
  { text: 'Saudi Arabica Reserve', icon: Flame },
  { text: 'Mount Watad 1,850m', icon: Mountain },
  { text: 'Mount Faifa 1,920m', icon: Mountain },
  { text: 'Artisanal Light Roast', icon: Flame },
  { text: 'Direct Farmer Alliance', icon: Leaf },
];

export const MarqueeTicker: React.FC = () => {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative py-5 bg-[#C86D51] overflow-hidden border-y border-[#b05c42] z-10">
      <div className="animate-marquee flex items-center gap-0 hover:[animation-play-state:paused] will-change-transform">
        {doubled.map((item, idx) => {
          const Icon = item.icon;
          return (
            <span
              key={idx}
              className="flex items-center gap-3 px-8 text-[#F7F4EF] font-sans text-xs font-semibold uppercase tracking-[0.22em] whitespace-nowrap"
            >
              <Icon className="w-3.5 h-3.5 opacity-75 shrink-0" />
              {item.text}
              <span className="w-1.5 h-1.5 rounded-full bg-[#F7F4EF]/40 ml-2" />
            </span>
          );
        })}
      </div>
    </div>
  );
};
