// =============================================================================
// components/SettingsPanel.jsx — Slide-in settings panel (right side)
// Controls: theme, pace caret, caret style, font size, interface options, data
// =============================================================================

window.GameComponents = window.GameComponents || {};

window.GameComponents.SettingsPanel = function SettingsPanel({
  isOpen,
  onClose,
  settings,
  setSettings,
  stats,
  setStats,
}) {
  const { INITIAL_STATS } = window.GameUtils;

  const handleClearStats = () => {
    if (confirm('Clear all local stats and personal best?')) {
      setStats(INITIAL_STATS);
    }
  };

  return (
    <div
      className={`settings-overlay${isOpen ? ' active' : ''}`}
      onClick={onClose}
    >
      <div className="settings-panel" onClick={e => e.stopPropagation()}>

        {/* Panel header */}
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="icon-btn" onClick={onClose}>
            <i data-lucide="x" style={{ width: 20, height: 20 }}></i>
          </button>
        </div>

        <div className="settings-scroll">

          {/* Theme */}
          <div className="settings-section">
            <span className="settings-label">Theme</span>
            <div className="settings-options-grid">
              {['light', 'dark'].map(t => (
                <button
                  key={t}
                  className={`settings-option-btn ${settings.theme === t ? 'active' : ''}`}
                  onClick={() => setSettings(prev => ({ ...prev, theme: t }))}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Pace caret */}
          <div className="settings-section">
            <span className="settings-label">Pace Caret (target WPM)</span>
            <div className="settings-options-grid">
              {[0, 40, 60, 80, 100, 120].map(v => (
                <button
                  key={v}
                  className={`settings-option-btn ${settings.paceWPM === v ? 'active' : ''}`}
                  onClick={() => setSettings(prev => ({ ...prev, paceWPM: v }))}
                >
                  {v === 0 ? 'off' : `${v}`}
                </button>
              ))}
            </div>
            <div className="pace-custom-container">
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Custom:</span>
              <input
                type="number"
                className="pace-input"
                min="0" max="300"
                value={settings.paceWPM || ''}
                onChange={e => setSettings(prev => ({ ...prev, paceWPM: parseInt(e.target.value) || 0 }))}
                placeholder="e.g. 75"
              />
            </div>
          </div>

          {/* Caret style */}
          <div className="settings-section">
            <span className="settings-label">Caret Style</span>
            <div className="settings-options-grid">
              {['line', 'block', 'underline'].map(s => (
                <button
                  key={s}
                  className={`settings-option-btn ${settings.caretStyle === s ? 'active' : ''}`}
                  onClick={() => setSettings(prev => ({ ...prev, caretStyle: s }))}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Font size */}
          <div className="settings-section">
            <span className="settings-label">Font Size</span>
            <div className="settings-options-grid">
              {['small', 'medium', 'large'].map(s => (
                <button
                  key={s}
                  className={`settings-option-btn ${settings.fontSize === s ? 'active' : ''}`}
                  onClick={() => setSettings(prev => ({ ...prev, fontSize: s }))}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Content Options */}
          <div className="settings-section">
            <span className="settings-label">Content</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                ['punctuation', 'Punctuation (commas, periods, caps)'],
                ['numbers', 'Numbers (inject random numbers)'],
              ].map(([k, label]) => (
                <label
                  key={k}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', fontSize: '0.875rem' }}
                >
                  <input
                    type="checkbox"
                    checked={settings[k] || false}
                    onChange={e => setSettings(prev => ({ ...prev, [k]: e.target.checked }))}
                    style={{ accentColor: 'var(--accent)', width: 15, height: 15 }}
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>

          {/* Stop on Error */}
          <div className="settings-section">
            <span className="settings-label">Stop on Error</span>
            <div className="settings-options-grid">
              {['off', 'letter', 'word'].map(s => (
                <button
                  key={s}
                  className={`settings-option-btn ${settings.stopOnError === s ? 'active' : ''}`}
                  onClick={() => setSettings(prev => ({ ...prev, stopOnError: s }))}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Confidence Mode */}
          <div className="settings-section">
            <span className="settings-label">Confidence Mode</span>
            <div className="settings-options-grid">
              {['off', 'on', 'max'].map(c => (
                <button
                  key={c}
                  className={`settings-option-btn ${settings.confidenceMode === c ? 'active' : ''}`}
                  onClick={() => setSettings(prev => ({ ...prev, confidenceMode: c }))}
                >
                  {c === 'off' ? 'off' : c === 'on' ? 'on (word)' : 'max (no backspace)'}
                </button>
              ))}
            </div>
          </div>

          {/* Interface toggles */}
          <div className="settings-section">
            <span className="settings-label">Interface</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                ['showLiveWPM', 'Show live WPM during test'],
                ['smoothCaret', 'Smooth cursor animation'],
              ].map(([k, label]) => (
                <label
                  key={k}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', fontSize: '0.875rem' }}
                >
                  <input
                    type="checkbox"
                    checked={settings[k]}
                    onChange={e => setSettings(prev => ({ ...prev, [k]: e.target.checked }))}
                    style={{ accentColor: 'var(--accent)', width: 15, height: 15 }}
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>

          {/* Data */}
          <div className="settings-section">
            <span className="settings-label">Data</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
              <span>Best: <strong style={{ color: 'var(--text-primary)' }}>{stats.bestWPM || 0} wpm</strong></span>
              <span>Total tests: <strong style={{ color: 'var(--text-primary)' }}>{stats.totalTests || 0}</strong></span>
            </div>
            <button
              className="settings-option-btn"
              style={{ color: 'var(--error)', borderColor: 'var(--error)' }}
              onClick={handleClearStats}
            >
              Clear Stats
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
