import React from 'react';
import { Sparkles } from 'lucide-react';

interface WebGLFallbackProps {
  mode?: 'cup' | 'package';
}

export const WebGLFallback: React.FC<WebGLFallbackProps> = ({ mode = 'cup' }) => {
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 min-h-[320px]">
      <div className="relative z-10 text-center max-w-sm glass-panel p-6 rounded-2xl border border-copper-subtle/30 shadow-2xl">
        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#C86D51]/10 flex items-center justify-center text-[#D49B5E]">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <img
          src={mode === 'cup' ? '/images/pour-over.png' : '/images/peaks-package.png'}
          alt={mode === 'cup' ? 'Jazean Artisanal Cup' : 'Jazean Peak Coffee Bag'}
          className="w-44 h-44 object-cover mx-auto rounded-full border-2 border-[#D49B5E]/30 mb-4 shadow-xl transform hover:scale-105 transition-transform duration-500"
        />
        <h4 className="font-serif text-xl text-[#F7F4EF] mb-1">
          {mode === 'cup' ? 'Artisanal Jazean Cup' : 'Jazean Mountain Origins'}
        </h4>
        <p className="text-xs text-[#A89F95] font-sans">
          {mode === 'cup' ? 'Terracotta ceramic glazed with single-origin espresso' : '1,850m Jazan highlands hand-picked roasts'}
        </p>
      </div>
    </div>
  );
};
