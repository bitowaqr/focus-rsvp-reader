export interface ReaderSettings {
  targetWpm: number;
  rampDuration: number; // in seconds
  startWpm: number;
  fontSize: number; // in rem
}

export interface ReaderStats {
  wordsRead: number;
  finalWpm: number;
  totalTime: number; // in seconds
}

export interface WordData {
  original: string;
  left: string;
  pivot: string;
  right: string;
  index: number;
}

export enum AppState {
  IDLE = 'IDLE',
  READING = 'READING',
  PAUSED = 'PAUSED',
  FINISHED = 'FINISHED',
}
