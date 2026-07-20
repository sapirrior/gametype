// =============================================================================
// utils/helpers.js — Pure functions and app-wide constants
// Exposed on window.GameUtils for use across all component files
// =============================================================================

window.GameUtils = {

  // ── WPM / Accuracy ──────────────────────────────────────────────────────────

  calculateWPM(correctChars, seconds) {
    if (seconds <= 0 || correctChars <= 0) return 0;
    return Math.round((correctChars / 5) / (seconds / 60));
  },

  calculateAccuracy(correct, total) {
    if (total <= 0) return 100;
    return Math.round((correct / total) * 1000) / 10;
  },

  // Compare typedText char-by-char against the expected paragraph string
  countCorrectChars(typed, expected) {
    let c = 0;
    for (let i = 0; i < typed.length; i++) {
      if (i < expected.length && typed[i] === expected[i]) c++;
    }
    return c;
  },

  // Apply Punctuation & Numbers formatting to a word list
  applyPunctuationAndNumbers(words, usePunc, useNum) {
    if (!usePunc && !useNum) return words;

    let processed = [...words];
    
    // 1. Inject Numbers
    if (useNum) {
      for (let i = 0; i < processed.length; i++) {
        // ~10% chance to replace with a number
        if (Math.random() < 0.10) {
          const rand = Math.random();
          if (rand < 0.4) {
            processed[i] = Math.floor(Math.random() * 10).toString(); // 0-9
          } else if (rand < 0.8) {
            processed[i] = Math.floor(Math.random() * 90 + 10).toString(); // 10-99
          } else {
            processed[i] = Math.floor(Math.random() * 36 + 1990).toString(); // Years 1990-2025
          }
        }
      }
    }

    // 2. Inject Punctuation
    if (usePunc) {
      let capitalizeNext = true;
      for (let i = 0; i < processed.length; i++) {
        let w = processed[i];
        
        if (capitalizeNext) {
          w = w.charAt(0).toUpperCase() + w.slice(1);
          capitalizeNext = false;
        }

        const rand = Math.random();
        
        // Random punctuation attachments
        if (i > 0 && i < processed.length - 1 && rand < 0.15) {
          const puncRand = Math.random();
          if (puncRand < 0.4) {
            w = w + ",";
          } else if (puncRand < 0.7) {
            w = w + ".";
            capitalizeNext = true;
          } else if (puncRand < 0.85) {
            w = w + "?";
            capitalizeNext = true;
          } else {
            w = `"${w}"`;
          }
        }

        processed[i] = w;
      }
      
      // Ensure the last word has a period
      if (processed.length > 0) {
        let lastIdx = processed.length - 1;
        let last = processed[lastIdx];
        if (!last.endsWith(".") && !last.endsWith("?")) {
          // Remove any ending commas
          if (last.endsWith(",")) last = last.slice(0, -1);
          processed[lastIdx] = last + ".";
        }
      }
    }

    return processed;
  },

  // ── Default values ───────────────────────────────────────────────────────────

  DEFAULT_SETTINGS: {
    timeLimit:      30,       // seconds; 0 = unlimited
    paceWPM:        0,        // ghost caret target; 0 = off
    caretStyle:     'line',    // 'line' | 'block' | 'underline'
    fontSize:       'medium',  // 'small' | 'medium' | 'large'
    wordList:       'eng200',  // 'eng200' | 'eng1000'
    showLiveWPM:    true,
    smoothCaret:    true,
    theme:          'light',   // 'light' | 'dark'
    punctuation:    false,
    numbers:        false,
    stopOnError:    'off',     // 'off' | 'letter' | 'word'
    confidenceMode: 'off',     // 'off' | 'on' | 'max'
  },

  INITIAL_STATS: {
    history:        [],
    bestWPM:        0,
    totalTests:     0,
    totalTimeTyped: 0,
  },

};
