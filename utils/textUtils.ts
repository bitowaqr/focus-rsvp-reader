import { WordData } from '../types';

// Optimal Recognition Point (ORP) Calculation
// Ideally, the eye lands slightly to the left of the center of the word.
export const calculatePivotIndex = (word: string): number => {
  const len = word.length;
  if (len === 1) return 0;
  if (len >= 2 && len <= 5) return 1;
  if (len >= 6 && len <= 9) return 2;
  if (len >= 10 && len <= 13) return 3;
  return 4;
};

export const parseText = (text: string): WordData[] => {
  // Normalize whitespace and split by spaces
  const rawWords = text.trim().split(/\s+/);
  
  return rawWords.map((word, index) => {
    // Strip punctuation for the visual pivot calculation, but keep it for display
    // Logic: We want to pivot on the letters, not the trailing comma
    const cleanMatch = word.match(/^([^\p{L}\p{N}]*)([\p{L}\p{N}\-_]+)([^\p{L}\p{N}]*)$/u);
    
    let left = '';
    let pivot = '';
    let right = '';

    if (cleanMatch) {
      const [, prefix, core, suffix] = cleanMatch;
      const pivotIdx = calculatePivotIndex(core);
      
      const coreLeft = core.substring(0, pivotIdx);
      const corePivot = core.substring(pivotIdx, pivotIdx + 1);
      const coreRight = core.substring(pivotIdx + 1);

      left = prefix + coreLeft;
      pivot = corePivot;
      right = coreRight + suffix;
    } else {
      // Fallback for symbols or weird strings
      const pivotIdx = Math.floor(word.length / 2);
      left = word.substring(0, pivotIdx);
      pivot = word.substring(pivotIdx, pivotIdx + 1);
      right = word.substring(pivotIdx + 1);
    }

    return {
      original: word,
      left,
      pivot,
      right,
      index
    };
  });
};