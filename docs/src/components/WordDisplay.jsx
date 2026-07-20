// =============================================================================
// components/WordDisplay.jsx — Core typing area
// Renders words, characters, smooth cursor, pace ghost caret, live stats
// =============================================================================

window.GameComponents = window.GameComponents || {};

window.GameComponents.WordDisplay = function WordDisplay({
  // Data
  words,
  typedText,
  typedWords,
  currentWordIndex,
  gameState,
  liveWpm,
  timeLeft,
  secondsElapsed,
  settings,
  paceLeft,
  cursorPos,
  cursorTransition,
  // Focus state
  isFocused,
  setIsFocused,
  onFocus,
  // DOM refs (passed from App so App can read them)
  inputRef,
  wordsContainerRef,
  activeCharRef,
  activeWordRef,
}) {
  const isTyping   = gameState === 'typing';
  const isIdle     = gameState === 'idle';

  return (
    <div
      className="test-area-container"
      onClick={() => {
        setIsFocused(true);
        onFocus();
      }}
    >
      {/* Focus overlay */}
      {!isFocused && (
        <div className="focus-banner">
          <span className="focus-banner-desktop">Click to focus and start typing</span>
          <span className="focus-banner-mobile">Tap the keyboard icon above to start typing</span>
        </div>
      )}

      {/* Live stats bar — only visible while actively typing */}
      <div
        className="typing-meta-bar"
        style={{ visibility: isTyping ? 'visible' : 'hidden' }}
      >
        <span className="live-wpm">
          {settings.showLiveWPM ? `${liveWpm} wpm` : ''}
        </span>
        <span className="live-timer">
          {settings.timeLimit > 0
            ? `${Math.max(0, timeLeft)}s`
            : `${secondsElapsed}s`}
        </span>
      </div>

      {/* Word canvas */}
      <div className="words-wrapper" ref={wordsContainerRef}>

        {/* Main smooth caret */}
        <div
          className={`caret-cursor ${settings.caretStyle} ${isIdle ? 'blink' : ''}`}
          style={{
            left: cursorPos.left,
            top:  cursorPos.top,
            transition: cursorTransition,
          }}
        />

        {/* Pace ghost caret — only visible during typing when configured */}
        {settings.paceWPM > 0 && isTyping && (
          <div
            className="ghost-caret"
            style={{ left: paceLeft, top: cursorPos.top }}
            title={`Ghost at ${settings.paceWPM} wpm`}
          />
        )}

        {/* Words */}
        <div className="words-row">
          {words.map((word, wi) => {
            const isCurrent = wi === currentWordIndex;
            const typed     = wi < typedWords.length ? typedWords[wi] : '';

            return (
              <span
                key={wi}
                className="word-span"
                ref={isCurrent ? activeWordRef : null}
              >
                {/* Regular characters */}
                {word.split('').map((ch, ci) => {
                  let cls = 'char-span';
                  if (ci < typed.length) {
                    cls += typed[ci] === ch ? ' correct' : ' incorrect';
                  }
                  // Cursor sits before this char when within-word bounds
                  const isActive = isCurrent && ci === typed.length && typed.length < word.length;
                  return (
                    <span key={ci} className={cls} ref={isActive ? activeCharRef : null}>
                      {ch}
                    </span>
                  );
                })}

                {/* Sentinel: zero-size inline anchor for cursor at end of word.
                    Uses font-size:0 + display:inline so bounding rect sits
                    exactly on the text baseline — no vertical drift. */}
                {isCurrent && typed.length === word.length && (
                  <span
                    ref={activeCharRef}
                    style={{ display: 'inline', fontSize: 0 }}
                  />
                )}

                {/* Overflow characters (typed past word length) */}
                {typed.length > word.length &&
                  typed.slice(word.length).split('').map((ch, ei) => {
                    const isLast = isCurrent && ei === typed.length - word.length - 1;
                    return (
                      <span
                        key={`x${ei}`}
                        className="char-span extra"
                        ref={isLast ? activeCharRef : null}
                      >
                        {ch}
                      </span>
                    );
                  })}
              </span>
            );
          })}
        </div>
      </div>

      {/* Hidden input — keeps mobile virtual keyboard accessible */}
      <input
        ref={inputRef}
        type="text"
        className="hidden-input"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
        tabIndex={-1}
      />
    </div>
  );
};
