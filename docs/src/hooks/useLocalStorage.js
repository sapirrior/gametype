// =============================================================================
// hooks/useLocalStorage.js — Persistent localStorage state hook
// Exposed on window.GameHooks
// =============================================================================

window.GameHooks = {

  useLocalStorage(key, initialValue) {
    const { useState } = React;

    const [storedValue, setStoredValue] = useState(() => {
      try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
      } catch {
        return initialValue;
      }
    });

    const setValue = (value) => {
      try {
        const v = value instanceof Function ? value(storedValue) : value;
        setStoredValue(v);
        window.localStorage.setItem(key, JSON.stringify(v));
      } catch (e) {
        console.error('[useLocalStorage]', e);
      }
    };

    return [storedValue, setValue];
  },

};
