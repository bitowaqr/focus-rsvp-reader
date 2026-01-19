import React, { ChangeEvent } from 'react';
import { ReaderSettings, AppState } from '../types';

interface ControlPanelProps {
  settings: ReaderSettings;
  updateSettings: (key: keyof ReaderSettings, value: number) => void;
  text: string;
  setText: (text: string) => void;
  appState: AppState;
  onTogglePlay: () => void;
  onReset: () => void;
  hasText: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  settings,
  updateSettings,
  text,
  setText,
  appState,
  onTogglePlay,
  onReset,
  hasText,
}) => {
  const isReading = appState === AppState.READING;
  const isPaused = appState === AppState.PAUSED;

  const handleFontSizeChange = (delta: number) => {
    const newSize = Math.min(Math.max(1, settings.fontSize + delta), 10);
    updateSettings('fontSize', newSize);
  };

  return (
    <aside className="w-full md:w-80 h-auto md:h-screen flex flex-col border-r border-stone-200 bg-paper z-20 transition-all duration-300">
      <div className="p-8 pb-4">
        <h1 className="font-serif text-3xl mb-1 text-ink tracking-tight">Focus</h1>
        <p className="text-stone-500 text-sm font-sans mb-8">Scrappy Speed Reader</p>
      </div>

      <div className="flex-1 overflow-y-auto px-8 space-y-8 no-scrollbar">
        {/* Speed Control */}
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">Target Speed</label>
            <span className="font-mono text-sm text-ink">{settings.targetWpm} WPM</span>
          </div>
          <input
            type="range"
            min="100"
            max="1000"
            step="50"
            value={settings.targetWpm}
            onChange={(e) => updateSettings('targetWpm', Number(e.target.value))}
            disabled={isReading}
            className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-accent disabled:opacity-50"
          />
          <div className="flex justify-between text-xs text-stone-400 font-mono">
            <span>100</span>
            <span>1000</span>
          </div>
        </div>

        {/* Ramp Control */}
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">Ramp Up</label>
            <span className="font-mono text-sm text-ink">{settings.rampDuration} sec</span>
          </div>
          <input
            type="range"
            min="0"
            max="30"
            step="1"
            value={settings.rampDuration}
            onChange={(e) => updateSettings('rampDuration', Number(e.target.value))}
            disabled={isReading}
            className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-stone-500 disabled:opacity-50"
          />
          <p className="text-xs text-stone-400 leading-relaxed">
            Accelerates from {settings.startWpm} to {settings.targetWpm} WPM over {settings.rampDuration} seconds.
          </p>
        </div>

        {/* Font Size Control */}
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">Font Size</label>
            <span className="font-mono text-sm text-ink">{settings.fontSize} rem</span>
          </div>
          <div className="flex items-center space-x-3">
             <button 
                onClick={() => handleFontSizeChange(-0.5)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 font-mono text-lg leading-none pb-1 transition-colors"
                disabled={isReading}
                aria-label="Decrease font size"
             >-</button>
             <input
                type="range"
                min="1"
                max="10"
                step="0.5"
                value={settings.fontSize}
                onChange={(e) => updateSettings('fontSize', Number(e.target.value))}
                disabled={isReading}
                className="flex-1 h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-stone-500 disabled:opacity-50"
             />
             <button 
                onClick={() => handleFontSizeChange(0.5)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 font-mono text-lg leading-none pb-1 transition-colors"
                disabled={isReading}
                aria-label="Increase font size"
             >+</button>
          </div>
        </div>

        {/* Text Input */}
        <div className="space-y-3 flex flex-col flex-1 h-64 md:h-auto">
          <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">Content</label>
          <textarea
            className="w-full flex-1 min-h-[120px] p-3 text-sm text-stone-700 bg-white border border-stone-200 rounded-md resize-none focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-all font-sans leading-relaxed placeholder:text-stone-300"
            placeholder="Paste your text here to begin..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isReading || isPaused}
          />
          <div className="text-right text-xs text-stone-400 font-mono">
             {text.trim().split(/\s+/).filter(w => w.length > 0).length} words
          </div>
        </div>
      </div>

      {/* Action Area */}
      <div className="p-8 border-t border-stone-200 bg-white/50 backdrop-blur-sm">
        <button
          onClick={onTogglePlay}
          disabled={!hasText}
          className={`w-full py-4 px-6 rounded-lg text-sm font-bold uppercase tracking-widest transition-all transform active:scale-95 shadow-sm
            ${isReading 
              ? 'bg-stone-100 text-stone-500 hover:bg-stone-200' 
              : 'bg-ink text-white hover:bg-stone-800'
            }
            ${!hasText ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          {isReading ? 'Stop' : isPaused ? 'Resume' : 'Start Reading'}
        </button>
        
        {(isReading || isPaused) && (
             <button
             onClick={onReset}
             className="w-full mt-3 py-2 text-xs font-bold text-stone-400 uppercase tracking-widest hover:text-red-500 transition-colors"
           >
             Reset
           </button>
        )}
      </div>
    </aside>
  );
};

export default ControlPanel;