// =============================================================================
// App.jsx — Root component
// Owns all game state, refs, and timers. Composes UI from sub-components.
// No raw JSX layout here — render delegates entirely to named components.
// =============================================================================

const { useState, useEffect, useRef, useMemo } = React;

// Pull in globals exposed by the other script files
const { calculateWPM, calculateAccuracy, countCorrectChars, DEFAULT_SETTINGS, INITIAL_STATS } = window.GameUtils;
const { useLocalStorage } = window.GameHooks;
const { Navbar, ConfigBar, WordDisplay, SettingsPanel, ResultsScreen } = window.GameComponents;

// ─── App ─────────────────────────────────────────────────────────────────────

function App() {

  // ── Persisted state ──────────────────────────────────────────────────────────
  const [settings, setSettings] = useLocalStorage('gametype_settings', DEFAULT_SETTINGS);
  const [stats,    setStats]    = useLocalStorage('gametype_stats',    INITIAL_STATS);

  // ── UI state ─────────────────────────────────────────────────────────────────
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [gameState,      setGameState]      = useState('idle'); // 'idle' | 'typing' | 'completed'
  const [isFocused,      setIsFocused]      = useState(true);

  // ── Game data ────────────────────────────────────────────────────────────────
  const [words,          setWords]          = useState([]);
  const [typedText,      setTypedText]      = useState(''); // full paragraph as one string

  // ── Timer / progress ─────────────────────────────────────────────────────────
  const [timeLeft,       setTimeLeft]       = useState(30);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [chartData,      setChartData]      = useState([]);
  const [paceLeft,       setPaceLeft]       = useState(0);

  // ── Cursor position ───────────────────────────────────────────────────────────
  const [cursorPos, setCursorPos] = useState({ left: 0, top: 0 });

  // ── Mutable refs (avoid stale closures in the global keydown handler) ────────
  const typedTextRef   = useRef('');
  const wordsRef       = useRef([]);
  const gameStateRef   = useRef('idle');
  const settingsRef    = useRef(settings);
  const secondsRef     = useRef(0);

  // Keep refs in sync with state
  useEffect(() => { wordsRef.current     = words;     }, [words]);
  useEffect(() => { gameStateRef.current = gameState; }, [gameState]);
  useEffect(() => { settingsRef.current  = settings;  }, [settings]);

  // ── Interval / animation refs ────────────────────────────────────────────────
  const timerRef     = useRef(null);
  const timelineRef  = useRef(null);
  const paceRef      = useRef(null);
  const cursorRafRef = useRef(null);

  // ── DOM refs ─────────────────────────────────────────────────────────────────
  const inputRef          = useRef(null);
  const wordsContainerRef = useRef(null);
  const activeCharRef     = useRef(null);
  const activeWordRef     = useRef(null);

  // ── Stable function refs (so empty-dep effect can call latest version) ───────
  const generateWordsRef = useRef(null);
  const startGameRef     = useRef(null);

  // ─── Theme sync ──────────────────────────────────────────────────────────────
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme || 'light');
  }, [settings.theme]);

  // ─── Derived values ──────────────────────────────────────────────────────────
  const typedWords       = typedText.split(' ');
  const currentWordIndex = typedWords.length - 1;

  const fontSizeCss = settings.fontSize === 'small' ? '1.2rem'
                    : settings.fontSize === 'large' ? '1.85rem'
                    : '1.5rem';

  const cursorTransition = settings.smoothCaret
    ? 'left 120ms cubic-bezier(0.23, 1, 0.32, 1), top 120ms cubic-bezier(0.23, 1, 0.32, 1)'
    : 'none';

  // ─── Word generation ──────────────────────────────────────────────────────────
  const generateWords = () => {
    clearInterval(timerRef.current);
    clearInterval(timelineRef.current);
    clearInterval(paceRef.current);

    const list = settingsRef.current.wordList === 'eng1000'
      ? window.WORDS.eng1000
      : window.WORDS.eng200;
    const shuffledRaw = [...list].sort(() => Math.random() - 0.5).slice(0, 120);
    const shuffled = window.GameUtils.applyPunctuationAndNumbers(
      shuffledRaw,
      settingsRef.current.punctuation,
      settingsRef.current.numbers
    );

    typedTextRef.current  = '';
    secondsRef.current    = 0;
    wordsRef.current      = shuffled;
    gameStateRef.current  = 'idle';

    setWords(shuffled);
    setTypedText('');
    setTimeLeft(settingsRef.current.timeLimit || 0);
    setSecondsElapsed(0);
    setChartData([]);
    setPaceLeft(0);
    setCursorPos({ left: 0, top: 0 });
    setGameState('idle');

    setTimeout(() => inputRef.current && inputRef.current.focus(), 30);
  };
  generateWordsRef.current = generateWords;

  // Re-generate when mode settings change
  useEffect(() => { generateWords(); }, [settings.wordList, settings.timeLimit, settings.punctuation, settings.numbers]);

  // ─── Focus ────────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (isFocused && gameStateRef.current !== 'completed') {
      inputRef.current && inputRef.current.focus();
    }
  }, [isFocused]);

  const showKeyboard = () => {
    setIsFocused(true);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // ─── Cursor positioning (rAF) ─────────────────────────────────────────────────
  // top  ← activeWordRef  (stable vertical rail for the whole line)
  // left ← activeCharRef  (precise horizontal per character)
  useEffect(() => {
    if (gameState === 'completed') return;
    if (cursorRafRef.current) cancelAnimationFrame(cursorRafRef.current);

    cursorRafRef.current = requestAnimationFrame(() => {
      const container = wordsContainerRef.current;
      if (!container) return;

      const rowEl = container.querySelector('.words-row');
      const wordEl = activeWordRef.current;
      if (!wordEl || !rowEl) return;

      const pr = container.getBoundingClientRect();
      const wr = wordEl.getBoundingClientRect();
      const rr = rowEl.getBoundingClientRect();

      // Calculate vertical row translation to keep active line centered on the 2nd line
      const relativeWordTop = wr.top - rr.top;
      const lineWordHeight = wr.height || 36;
      const targetTop = lineWordHeight; // i.e., line 2 index

      let translateY = 0;
      if (relativeWordTop > targetTop) {
        translateY = -(relativeWordTop - targetTop);
      }

      rowEl.style.transform = `translateY(${translateY}px)`;

      // Set caret Y relative to outer container (math-based offset)
      const top = relativeWordTop + translateY;

      const charEl = activeCharRef.current;
      const left   = charEl
        ? charEl.getBoundingClientRect().left - pr.left
        : wr.left - pr.left;

      setCursorPos({ left, top });
    });
  }, [typedText, currentWordIndex, gameState, words]);

  // ─── Start game ───────────────────────────────────────────────────────────────
  const startGame = () => {
    gameStateRef.current = 'typing';
    setGameState('typing');

    // 1-second countdown tick
    timerRef.current = setInterval(() => {
      secondsRef.current += 1;
      const elapsed = secondsRef.current;
      setSecondsElapsed(elapsed);

      const limit = settingsRef.current.timeLimit;
      if (limit > 0) {
        const left = limit - elapsed;
        setTimeLeft(left);
        if (left <= 0) {
          clearInterval(timerRef.current);
          clearInterval(timelineRef.current);
          clearInterval(paceRef.current);
          finishGameNow(elapsed);
        }
      } else {
        setTimeLeft(null);
      }
    }, 1000);

    // WPM timeline snapshot every 1s for the results chart
    timelineRef.current = setInterval(() => {
      const elapsed = secondsRef.current;
      if (elapsed < 1) return;
      const typed    = typedTextRef.current;
      const tWds     = typed.split(' ');
      const expected = wordsRef.current.slice(0, tWds.length).join(' ');
      const correct  = countCorrectChars(typed, expected);
      setChartData(prev => [...prev, { time: elapsed, wpm: calculateWPM(correct, elapsed) }]);
    }, 1000);

    // Pace ghost caret interval
    const pw = settingsRef.current.paceWPM;
    if (pw > 0) {
      const pxPerTick = ((pw * 5) / 60 * 14) / 10; // chars/sec × avg-char-width / ticks-per-sec
      paceRef.current = setInterval(() => setPaceLeft(p => p + pxPerTick), 100);
    }
  };
  startGameRef.current = startGame;

  // ─── Finish game ──────────────────────────────────────────────────────────────
  const finishGameNow = (elapsed) => {
    gameStateRef.current = 'completed';
    setGameState('completed');

    const typed    = typedTextRef.current;
    const tWds     = typed.split(' ');
    const expected = wordsRef.current.slice(0, tWds.length).join(' ');
    const correct  = countCorrectChars(typed, expected);
    const duration = Math.max(elapsed, 1);

    const finalWpm      = calculateWPM(correct, duration);
    const finalRawWpm   = calculateWPM(typed.length, duration);
    const finalAccuracy = calculateAccuracy(correct, typed.length);

    setStats(prev => {
      const isPB = finalWpm > (prev.bestWPM || 0);
      return {
        history: [
          {
            date: new Date().toISOString(),
            wpm: finalWpm, rawWpm: finalRawWpm,
            accuracy: finalAccuracy, time: duration, chars: typed.length,
          },
          ...(prev.history || []),
        ].slice(0, 50),
        bestWPM:        isPB ? finalWpm : prev.bestWPM,
        totalTests:     (prev.totalTests || 0) + 1,
        totalTimeTyped: (prev.totalTimeTyped || 0) + duration,
      };
    });
  };

  // ─── Global keyboard handler ──────────────────────────────────────────────────
  // Empty deps — reads all mutable state via refs to avoid stale closures.
  useEffect(() => {
    const handler = (e) => {
      const gs = gameStateRef.current;

      // Tab / Esc always restarts
      if (e.key === 'Tab' || e.key === 'Escape') {
        e.preventDefault();
        generateWordsRef.current();
        return;
      }

      if (gs === 'completed') return;
      
      const isWordBackspace = (e.ctrlKey || e.metaKey) && e.key === 'Backspace';
      if (e.ctrlKey || e.metaKey || e.altKey) {
        if (!isWordBackspace) return;
      }
      if (e.key.length > 1 && e.key !== 'Backspace') return;

      const typed  = typedTextRef.current;
      const wds    = wordsRef.current;
      const sett   = settingsRef.current;

      const tWds   = typed.split(' ');
      const cwIdx  = tWds.length - 1;
      const cwT    = tWds[cwIdx] || '';
      const cwW    = wds[cwIdx]  || '';

      // Start game on first printable key
      if (gs === 'idle' && e.key !== 'Backspace') {
        startGameRef.current();
      }

      // Backspace — respecting Confidence Mode and supporting Ctrl+Backspace
      if (e.key === 'Backspace') {
        e.preventDefault();
        if (sett.confidenceMode === 'max') return;
        if (sett.confidenceMode === 'on' && typed.endsWith(' ')) return;
        if (typed.length === 0) return;

        let next;
        if (e.ctrlKey || e.metaKey) {
          const trimmed = typed.endsWith(' ') ? typed.slice(0, -1) : typed;
          const lastSpace = trimmed.lastIndexOf(' ');
          next = lastSpace === -1 ? '' : typed.substring(0, lastSpace + 1);
        } else {
          next = typed.slice(0, -1);
        }

        typedTextRef.current = next;
        setTypedText(next);
        return;
      }

      // Space — advance to next word
      if (e.key === ' ') {
        e.preventDefault();
        if (typed.length === 0 || typed.endsWith(' ')) return;

        // Stop on Error: word (prevent space if current word has errors)
        if (sett.stopOnError === 'word') {
          const hasErrors = cwT !== cwW.slice(0, cwT.length) || cwT.length !== cwW.length;
          if (hasErrors) return;
        }

        const next = typed + ' ';
        typedTextRef.current = next;
        setTypedText(next);

        // Replenish word pool when near the end
        if (tWds.length >= wds.length - 15) {
          const list = sett.wordList === 'eng1000' ? window.WORDS.eng1000 : window.WORDS.eng200;
          const extraRaw = [...list].sort(() => Math.random() - 0.5).slice(0, 60);
          const extra = window.GameUtils.applyPunctuationAndNumbers(
            extraRaw,
            sett.punctuation,
            sett.numbers
          );
          setWords(prev => {
            const nxt = [...prev, ...extra];
            wordsRef.current = nxt;
            return nxt;
          });
        }
        return;
      }

      // Stop on Error: letter (ignore keypress if it doesn't match expected char)
      if (sett.stopOnError === 'letter') {
        const expectedChar = cwT.length < cwW.length ? cwW[cwT.length] : ' ';
        if (e.key !== expectedChar) {
          e.preventDefault();
          return;
        }
      }

      // Regular character — cap overflow per word at +8 chars
      if (cwT.length >= cwW.length + 8) return;

      const next = typed + e.key;
      typedTextRef.current = next;
      setTypedText(next);
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // ─── Cleanup ─────────────────────────────────────────────────────────────────
  useEffect(() => () => {
    clearInterval(timerRef.current);
    clearInterval(timelineRef.current);
    clearInterval(paceRef.current);
    if (cursorRafRef.current) cancelAnimationFrame(cursorRafRef.current);
  }, []);

  // ─── Live WPM (display only) ──────────────────────────────────────────────────
  const liveWpm = useMemo(() => {
    if (secondsElapsed < 1 || typedText.length === 0) return 0;
    const tWds     = typedText.split(' ');
    const expected = words.slice(0, tWds.length).join(' ');
    return calculateWPM(countCorrectChars(typedText, expected), secondsElapsed);
  }, [typedText, secondsElapsed, words]);

  // ─── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="app-container" style={{ '--font-size-typing': fontSizeCss }}>

      <Navbar
        settings={settings}
        setSettings={setSettings}
        onRestart={generateWords}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onShowKeyboard={showKeyboard}
      />

      {gameState !== 'completed' ? (
        <>
          <ConfigBar
            settings={settings}
            setSettings={setSettings}
            isTyping={gameState === 'typing'}
          />

          <WordDisplay
            words={words}
            typedText={typedText}
            typedWords={typedWords}
            currentWordIndex={currentWordIndex}
            gameState={gameState}
            settings={settings}
            liveWpm={liveWpm}
            timeLeft={timeLeft}
            secondsElapsed={secondsElapsed}
            paceLeft={paceLeft}
            cursorPos={cursorPos}
            cursorTransition={cursorTransition}
            isFocused={isFocused}
            setIsFocused={setIsFocused}
            onFocus={() => inputRef.current && inputRef.current.focus()}
            inputRef={inputRef}
            wordsContainerRef={wordsContainerRef}
            activeCharRef={activeCharRef}
            activeWordRef={activeWordRef}
          />
        </>
      ) : (
        <ResultsScreen
          stats={stats}
          chartData={chartData}
          onRestart={generateWords}
        />
      )}

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        setSettings={setSettings}
        stats={stats}
        setStats={setStats}
      />

      {/* Footer */}
      <footer>
        <div className="footer-left">
          <span>Best: <strong>{stats.bestWPM || 0} wpm</strong></span>
          <span>·</span>
          <span>Tests: <strong>{stats.totalTests || 0}</strong></span>
        </div>

        <div className="footer-center">
          <span className="footer-copyright">© 2026 Nolan Stark</span>
          <span>·</span>
          <a
            className="footer-link"
            href="https://github.com/sapirrior/gametype"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i data-lucide="github" style={{ width: 13, height: 13 }}></i>
            github/sapirrior
          </a>
        </div>

        <div className="restart-hint">
          <i data-lucide="keyboard" style={{ width: 14, height: 14 }}></i>
          <span>tab · esc to restart</span>
        </div>
      </footer>


    </div>
  );
}

// ─── Boot ─────────────────────────────────────────────────────────────────────
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

// Refresh Lucide icons after each React render cycle
setInterval(() => { if (typeof lucide !== 'undefined') lucide.createIcons(); }, 600);
