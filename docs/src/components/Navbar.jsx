// =============================================================================
// components/Navbar.jsx — Top navigation bar
// Logo · Theme toggle · Restart · Settings
// =============================================================================

window.GameComponents = window.GameComponents || {};

window.GameComponents.Navbar = function Navbar({ settings, setSettings, onRestart, onOpenSettings, onShowKeyboard }) {
  const isDark = settings.theme === 'dark';

  return (
    <header>
      <span className="logo" onClick={onRestart}>Gametype</span>

      <div className="nav-right">
        {/* Show keyboard — mobile/touch screens only */}
        <button
          className="icon-btn keyboard-btn"
          title="Show keyboard"
          onClick={onShowKeyboard}
        >
          <i data-lucide="keyboard" style={{ width: 18, height: 18 }}></i>
        </button>

        {/* Theme toggle */}
        <button
          className="icon-btn"
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => setSettings(prev => ({ ...prev, theme: isDark ? 'light' : 'dark' }))}
        >
          <i data-lucide={isDark ? 'sun' : 'moon'} style={{ width: 18, height: 18 }}></i>
        </button>

        {/* Restart */}
        <button className="icon-btn" title="Restart test (Tab)" onClick={onRestart}>
          <i data-lucide="rotate-ccw" style={{ width: 18, height: 18 }}></i>
        </button>

        {/* Settings */}
        <button className="icon-btn" title="Settings" onClick={onOpenSettings}>
          <i data-lucide="settings" style={{ width: 18, height: 18 }}></i>
        </button>
      </div>
    </header>
  );
};
