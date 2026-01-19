import React from 'react';
import { ReaderStats } from '../types';

interface StatsOverlayProps {
  stats: ReaderStats | null;
  onClose: () => void;
}

const StatsOverlay: React.FC<StatsOverlayProps> = ({ stats, onClose }) => {
  if (!stats) return null;

  return (
    <div className="absolute inset-0 bg-paper/90 backdrop-blur-sm z-30 flex items-center justify-center animate-fade-in">
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-stone-100 max-w-md w-full mx-4 text-center">
        <h2 className="font-serif text-3xl text-ink mb-2">Session Complete</h2>
        <div className="w-12 h-1 bg-accent mx-auto mb-8 rounded-full"></div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div className="text-center">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Words Read</p>
            <p className="font-mono text-4xl text-ink">{stats.wordsRead}</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Final Speed</p>
            <p className="font-mono text-4xl text-accent">{Math.round(stats.finalWpm)} <span className="text-lg text-stone-400">wpm</span></p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="bg-ink text-white px-8 py-3 rounded-lg font-bold uppercase tracking-widest text-xs hover:bg-stone-800 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default StatsOverlay;