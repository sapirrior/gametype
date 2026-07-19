// =============================================================================
// components/ConfigBar.jsx — Mode selector bar (time + word list)
// Fades out while typing to stay distraction-free
// =============================================================================

window.GameComponents = window.GameComponents || {};

window.GameComponents.ConfigBar = function ConfigBar({ settings, setSettings, isTyping }) {
  const barStyle = {
    opacity: isTyping ? 0 : 1,
    pointerEvents: isTyping ? 'none' : 'auto',
    transition: 'opacity 0.25s ease',
  };

  return (
    <div className="config-bar" style={barStyle}>

      {/* Time mode group */}
      <div className="config-group">
        <span className="config-label">time</span>
        {[15, 30, 60, 120, 0].map(t => (
          <button
            key={t}
            className={`config-btn ${settings.timeLimit === t ? 'active' : ''}`}
            onClick={() => setSettings(prev => ({ ...prev, timeLimit: t }))}
          >
            {t === 0 ? '∞' : t}
          </button>
        ))}
      </div>

      {/* Word list group */}
      <div className="config-group">
        <span className="config-label">words</span>
        {['eng200', 'eng1000'].map(wl => (
          <button
            key={wl}
            className={`config-btn ${settings.wordList === wl ? 'active' : ''}`}
            onClick={() => setSettings(prev => ({ ...prev, wordList: wl }))}
          >
            {wl === 'eng200' ? '200' : '1000'}
          </button>
        ))}
      </div>

    </div>
  );
};
