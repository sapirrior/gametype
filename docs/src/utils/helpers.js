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

  // ── Default values ───────────────────────────────────────────────────────────

  DEFAULT_SETTINGS: {
    timeLimit:   30,       // seconds; 0 = unlimited
    paceWPM:     0,        // ghost caret target; 0 = off
    caretStyle: 'line',    // 'line' | 'block' | 'underline'
    fontSize:   'medium',  // 'small' | 'medium' | 'large'
    wordList:   'eng200',  // 'eng200' | 'eng1000'
    showLiveWPM: true,
    smoothCaret: true,
    theme:      'light',   // 'light' | 'dark'
  },

  INITIAL_STATS: {
    history:       [],
    bestWPM:       0,
    totalTests:    0,
    totalTimeTyped: 0,
  },

};
