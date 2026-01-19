import React from 'react';
import { WordData } from '../types';

interface ReaderDisplayProps {
  currentWord: WordData | null;
  fontSize: number;
  currentWpm: number;
}

const ReaderDisplay: React.FC<ReaderDisplayProps> = ({ 
  currentWord, 
  fontSize,
  currentWpm
}) => {
  if (!currentWord) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-stone-300 select-none">
        <div className="w-16 h-1 bg-stone-200 mb-4 rounded-full"></div>
        <p className="font-serif italic text-lg">Ready to read</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-paper select-none cursor-default">
      
      {/* Visual Guides */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Horizontal Guide - subtle */}
        <div className="w-full h-px bg-stone-900/[0.04]"></div>
        {/* Vertical Guide - subtle */}
        <div className="absolute h-16 w-px bg-stone-900/[0.08] top-1/2 -translate-y-1/2"></div>
        
        {/* Top/Bottom brackets for focus */}
        <div className="absolute w-64 h-32 border-t border-b border-stone-900/[0.03]"></div>
      </div>

      {/* The Word - Using JetBrains Mono (font-mono) for perfect character alignment */}
      <div 
        className="flex items-baseline whitespace-nowrap font-mono font-medium leading-none z-10"
        style={{ fontSize: `${fontSize}rem` }}
      >
        {/* Left Context: Aligned to the right of this block */}
        <span className="text-right text-ink w-[45vw] md:w-[35vw] opacity-80">
          {currentWord.left}
        </span>

        {/* Pivot Character: Centered exactly. 
            In Monospace, 1ch is exactly the width of the character 0. 
            We use 1ch width to ensure the container is tight to the character.
        */}
        <span className="text-center text-accent w-[1ch] shrink-0 transform">
          {currentWord.pivot}
        </span>

        {/* Right Context: Aligned to the left of this block */}
        <span className="text-left text-ink w-[45vw] md:w-[35vw] opacity-80">
          {currentWord.right}
        </span>
      </div>
      
      {/* Live WPM Indicator */}
      <div className="absolute bottom-8 right-8 font-mono text-xs text-stone-300 tabular-nums tracking-widest uppercase">
        Current Speed <span className="text-stone-400 font-bold ml-2 text-sm">{Math.round(currentWpm)}</span> WPM
      </div>
    </div>
  );
};

export default ReaderDisplay;