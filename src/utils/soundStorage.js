// Persists the user's notification-sound preference across sessions.
// Default is enabled (true).

const SOUND_KEY = "taskflow_sound_enabled";

export const loadSoundEnabled = () => {
  try {
    const raw = localStorage.getItem(SOUND_KEY);
    if (raw === null) return true; // enabled by default
    return JSON.parse(raw) === true;
  } catch {
    return true;
  }
};

export const saveSoundEnabled = (enabled) => {
  try {
    localStorage.setItem(SOUND_KEY, JSON.stringify(Boolean(enabled)));
  } catch {
    // Silently ignore write errors
  }
};
