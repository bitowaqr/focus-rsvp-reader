import React, { useState, useEffect, useRef, useCallback } from 'react';
import ControlPanel from './components/ControlPanel';
import ReaderDisplay from './components/ReaderDisplay';
import StatsOverlay from './components/StatsOverlay';
import { ReaderSettings, AppState, WordData, ReaderStats } from './types';
import { parseText } from './utils/textUtils';

const DEFAULT_TEXT = `Speed reading is the process of rapidly recognizing and absorbing phrases or sentences on a page all at once, rather than identifying individual words. The amount of information that we process seems to be growing by the day, whether it’s emails, reports and websites at work or social media, books and magazines at home. We likely feel pressure to get through this information more quickly, so that we can "stay in the loop" and make informed decisions. Most people read at an average rate of 250 words per minute (wpm), but it’s possible to double or even triple that rate with the right techniques.`;

const App: React.FC = () => {
  const [text, setText] = useState<string>(DEFAULT_TEXT);
  const [words, setWords] = useState<WordData[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  
  const [settings, setSettings] = useState<ReaderSettings>({
    targetWpm: 300,
    rampDuration: 2,
    startWpm: 150,
    fontSize: 4,
  });

  const [stats, setStats] = useState<ReaderStats | null>(null);
  
  // Real-time WPM state for display purposes
  const [realtimeWpm, setRealtimeWpm] = useState<number>(0);
  
  // Refs for timer and loop management
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const indexRef = useRef<number>(0);
  
  // Using refs for values needed inside the tick function to avoid closure staleness without excessive dependency management
  const wordsRef = useRef<WordData[]>([]);
  const settingsRef = useRef<ReaderSettings>(settings);

  // Sync refs with state
  useEffect(() => {
    const parsed = parseText(text);
    setWords(parsed);
    wordsRef.current = parsed;
    
    if (appState === AppState.IDLE) {
      setCurrentIndex(0);
      indexRef.current = 0;
      setRealtimeWpm(settings.startWpm);
    }
  }, [text, appState, settings.startWpm]);

  useEffect(() => {
    settingsRef.current = settings;
    if (appState === AppState.IDLE) {
        setRealtimeWpm(settings.startWpm);
    }
  }, [settings, appState]);

  const updateSettings = (key: keyof ReaderSettings, value: number) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const stopReading = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const tick = useCallback(() => {
    const currentIdx = indexRef.current;
    const currentWords = wordsRef.current;
    
    if (currentIdx >= currentWords.length) {
      // Finished
      setAppState(AppState.FINISHED);
      const totalTime = (Date.now() - startTimeRef.current) / 1000;
      setStats({
        wordsRead: currentWords.length,
        finalWpm: settingsRef.current.targetWpm,
        totalTime
      });
      return;
    }

    // Update UI
    setCurrentIndex(currentIdx);

    // Calculate delay for next word
    const elapsed = (Date.now() - startTimeRef.current) / 1000;
    const { targetWpm, startWpm, rampDuration } = settingsRef.current;
    
    let currentWpm = targetWpm;
    if (elapsed < rampDuration) {
      const progress = elapsed / rampDuration;
      currentWpm = startWpm + (targetWpm - startWpm) * progress;
    }
    
    // Update the UI counter
    setRealtimeWpm(currentWpm);

    const delay = 60000 / currentWpm;

    // Schedule next
    indexRef.current = currentIdx + 1;
    timerRef.current = window.setTimeout(tick, delay);
  }, []);

  const onTogglePlay = () => {
    if (appState === AppState.READING) {
      stopReading();
      setAppState(AppState.PAUSED);
    } else {
      // Start or Resume
      if (appState === AppState.IDLE || appState === AppState.FINISHED) {
        indexRef.current = 0;
        // Start fresh
        startTimeRef.current = Date.now();
      } else if (appState === AppState.PAUSED) {
        // Resume
        // To maintain ramp logic (or reset it), we simply reset start time to now 
        // effectively restarting the ramp, which is acceptable UX for resuming after a pause.
        // Alternatively, we could calculate an offset to maintain previous ramp position, 
        // but resetting ramp on pause/play is usually preferred to regain focus.
        startTimeRef.current = Date.now(); 
      }
      
      setAppState(AppState.READING);
      tick();
    }
  };

  const onReset = () => {
    stopReading();
    setAppState(AppState.IDLE);
    setCurrentIndex(0);
    indexRef.current = 0;
    setStats(null);
    setRealtimeWpm(settings.startWpm);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => stopReading();
  }, [stopReading]);

  return (
    <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden bg-stone-50">
      <ControlPanel 
        settings={settings}
        updateSettings={updateSettings}
        text={text}
        setText={setText}
        appState={appState}
        onTogglePlay={onTogglePlay}
        onReset={onReset}
        hasText={words.length > 0}
      />

      <main className="flex-1 relative h-full">
        <ReaderDisplay 
          currentWord={words[currentIndex] || null}
          fontSize={settings.fontSize}
          currentWpm={realtimeWpm}
        />
        
        {appState === AppState.FINISHED && (
          <StatsOverlay 
            stats={stats}
            onClose={() => {
              setAppState(AppState.IDLE);
              setStats(null);
              setCurrentIndex(0);
              indexRef.current = 0;
              setRealtimeWpm(settings.startWpm);
            }}
          />
        )}
      </main>
    </div>
  );
};

export default App;