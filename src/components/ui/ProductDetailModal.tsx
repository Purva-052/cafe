import React from 'react';
import { X, Award, Mountain, Droplets, Compass } from 'lucide-react';
import type { MenuItem } from '../../data/menuData';


interface ProductDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onOpenReservation: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ item, onClose, onOpenReservation }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#120D0A]/85 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-xl glass-panel p-8 sm:p-10 rounded-3xl border border-copper-subtle/40 shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full glass-panel text-[#A89F95] hover:text-[#F7F4EF] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-mono text-[#C86D51] uppercase tracking-wider">{item.arabicName}</span>
            {item.isSignature && (
              <span className="text-[10px] font-mono text-[#D49B5E] px-2 py-0.5 rounded-full bg-[#D49B5E]/10 border border-[#D49B5E]/30">
                Signature Roast
              </span>
            )}
          </div>

          <h3 className="font-serif text-3xl sm:text-4xl text-[#F7F4EF] mb-4">{item.name}</h3>

          <p className="text-xs sm:text-sm text-[#A89F95] font-sans font-light leading-relaxed mb-6">
            {item.description}
          </p>

          {/* Flavor Notes Tag Cloud */}
          <div className="mb-6">
            <span className="text-[11px] uppercase tracking-wider text-[#A89F95] block mb-2 font-semibold">Tasting Flavor Profile:</span>
            <div className="flex flex-wrap gap-2">
              {item.notes.map((note) => (
                <span
                  key={note}
                  className="px-3 py-1 rounded-full text-xs font-sans bg-[#C86D51]/15 text-[#F7F4EF] border border-[#C86D51]/30"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Origin Specifications Table */}
          {item.origin && (
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 mb-6 text-xs">
              <div>
                <span className="text-[10px] text-[#A89F95] uppercase tracking-wider block flex items-center gap-1">
                  <Mountain className="w-3 h-3 text-[#D49B5E]" />
                  <span>Origin</span>
                </span>
                <span className="font-semibold text-[#F7F4EF] mt-0.5 block">{item.origin}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#A89F95] uppercase tracking-wider block flex items-center gap-1">
                  <Award className="w-3 h-3 text-[#C86D51]" />
                  <span>Elevation</span>
                </span>
                <span className="font-semibold text-[#D49B5E] mt-0.5 block">{item.elevation}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#A89F95] uppercase tracking-wider block flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-emerald-400" />
                  <span>Process</span>
                </span>
                <span className="font-semibold text-[#F7F4EF] mt-0.5 block">{item.process}</span>
              </div>
            </div>
          )}

          {/* Bottom Action Footer */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#A89F95] block">Price per serving</span>
              <span className="font-serif text-3xl text-[#F7F4EF]">{item.price}</span>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenReservation();
              }}
              className="px-6 py-3 rounded-full bg-[#C86D51] hover:bg-[#b05c42] text-[#F7F4EF] text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <Compass className="w-4 h-4" />
              <span>Taste at Sanctuary</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
