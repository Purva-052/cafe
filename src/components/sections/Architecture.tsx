import React, { useState } from 'react';
import { LOCATIONS } from '../../data/locationData';
import { MapPin, Clock, Volume2, VolumeX, ShieldCheck } from 'lucide-react';

interface ArchitectureProps {
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  onOpenReservation: () => void;
}

export const Architecture: React.FC<ArchitectureProps> = ({ isPlayingAudio, onToggleAudio, onOpenReservation }) => {
  const [activeLocId, setActiveLocId] = useState<string>(LOCATIONS[0].id);

  const activeLoc = LOCATIONS.find((l) => l.id === activeLocId) || LOCATIONS[0];

  return (
    <section id="sanctuaries" className="relative py-28 px-6 md:px-12 bg-[#1A1412] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div data-animate="slide-left">
            <span className="text-xs uppercase tracking-[0.3em] text-[#D49B5E] font-semibold flex items-center gap-2 mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Chapter 04 — The Sanctuaries
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#F7F4EF] leading-tight">
              Spaces Built for <span className="italic text-[#C86D51]">Presence</span>.
            </h2>
          </div>

          {/* Ambient Soundscape Toggle Bar */}
          <div className="glass-panel p-4 rounded-2xl border border-copper-subtle/30 flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-[#F7F4EF]">Sanctuary Soundscape</span>
              <span className="text-[11px] text-[#A89F95]">Procedural ambient café acoustics</span>
            </div>
            <button
              onClick={onToggleAudio}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-2 text-xs font-medium ${
                isPlayingAudio
                  ? 'bg-[#C86D51] text-white border-[#C86D51] shadow-lg'
                  : 'glass-panel text-[#D49B5E] border-white/10 hover:border-[#D49B5E]/50'
              }`}
            >
              {isPlayingAudio ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
              <span>{isPlayingAudio ? 'Sound On' : 'Listen'}</span>
            </button>
          </div>
        </div>

        {/* Location Selector Tabs */}
        <div className="flex items-center gap-4 mb-8">
          {LOCATIONS.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setActiveLocId(loc.id)}
              className={`px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeLocId === loc.id
                  ? 'bg-[#C86D51] text-[#F7F4EF] shadow-xl'
                  : 'glass-panel text-[#A89F95] hover:text-[#F7F4EF]'
              }`}
            >
              {loc.city} Flagship
            </button>
          ))}
        </div>

        {/* Active Location Showcase Card */}
        <div data-animate="scale-up" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 relative overflow-hidden">
          
          {/* Left Details */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-mono text-[#C86D51] tracking-widest uppercase block mb-2">
                {activeLoc.arabicName}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#F7F4EF] mb-3">
                {activeLoc.name}
              </h3>
              <p className="text-sm text-[#A89F95] font-sans font-light leading-relaxed mb-6">
                {activeLoc.tagline}
              </p>

              {/* Specs */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex items-start gap-3 text-xs text-[#D9CEBE]">
                  <MapPin className="w-4 h-4 text-[#C86D51] shrink-0 mt-0.5" />
                  <span>{activeLoc.address}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-[#D9CEBE]">
                  <Clock className="w-4 h-4 text-[#D49B5E] shrink-0" />
                  <span>{activeLoc.hours}</span>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#A89F95] block mb-3 font-semibold">
                Sanctuary Features:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {activeLoc.highlights.map((h) => (
                  <div key={h} className="text-xs text-[#F7F4EF] glass-badge px-3 py-1.5 rounded-lg flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D49B5E]"></span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action */}
            <div className="pt-4">
              <button
                onClick={onOpenReservation}
                className="px-8 py-3.5 rounded-full bg-[#C86D51] hover:bg-[#b05c42] text-[#F7F4EF] text-xs uppercase tracking-widest font-semibold transition-all cursor-pointer shadow-xl hover:shadow-[#C86D51]/30"
              >
                Reserve Tasting Session
              </button>
            </div>
          </div>

          {/* Right Photographic Feature */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden img-zoom-container border border-white/10 shadow-2xl h-[380px] sm:h-[450px]">
            <img
              src={activeLoc.image}
              alt={activeLoc.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120D0A] via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-6 right-6 glass-panel px-4 py-2 rounded-full text-xs text-[#D49B5E] border border-white/10">
              {activeLoc.status}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
