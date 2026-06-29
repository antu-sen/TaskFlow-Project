// Tracks which reminders have already been shown so they are never shown twice.
// Stored in localStorage under a separate key so it survives page refresh.

const NOTIFIED_KEY = "taskflow_notified_reminders";

// Returns a Set of notified keys (each key = "taskId|reminderDateTime")
export const loadNotifiedIds = () => {
  try {
    const raw = localStorage.getItem(NOTIFIED_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
};

// Adds one key to the notified set and persists it
export const saveNotifiedId = (key) => {
  try {
    const ids = loadNotifiedIds();
    ids.add(key);
    localStorage.setItem(NOTIFIED_KEY, JSON.stringify([...ids]));
  } catch {
    // Silently ignore write errors
  }
};

// Completely clears the notified list (used when tasks are reset)
export const clearNotifiedIds = () => {
  localStorage.removeItem(NOTIFIED_KEY);
};
