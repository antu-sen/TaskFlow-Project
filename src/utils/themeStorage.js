const THEME_KEY = "taskflow_theme";

export const getStoredTheme = () =>
  localStorage.getItem(THEME_KEY) ?? "dark";

export const applyTheme = (theme) => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  localStorage.setItem(THEME_KEY, theme);
};
