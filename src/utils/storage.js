const STORAGE_KEY = "taskflow_tasks";

// Read tasks from localStorage. Returns null if nothing is stored yet.
export const loadTasks = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    return JSON.parse(raw);
  } catch {
    // If data is corrupted, return null so demo tasks are loaded
    return null;
  }
};

// Save tasks array to localStorage
export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    console.error("TaskFlow: could not save to localStorage.");
  }
};

// Completely remove stored tasks (used in Settings → clear all)
export const clearStoredTasks = () => {
  localStorage.removeItem(STORAGE_KEY);
};
