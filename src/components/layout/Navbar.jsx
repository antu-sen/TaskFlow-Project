import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Sun, Moon } from "lucide-react";
import { applyTheme } from "../../utils/themeStorage";

const pageTitles = {
  "/": "Dashboard",
  "/tasks": "All Tasks",
  "/tasks/add": "Add Task",
  "/tasks/completed": "Completed Tasks",
  "/tasks/in-progress": "In Progress",
  "/tasks/pending": "Pending Tasks",
  "/tasks/high-priority": "High Priority",
  "/settings": "Settings",
};

const getTitle = (pathname) => {
  if (pageTitles[pathname]) return pageTitles[pathname];
  if (pathname.startsWith("/tasks/edit/")) return "Edit Task";
  if (pathname.startsWith("/tasks/")) return "Task Details";
  return "TaskFlow";
};

const Navbar = ({ onMenuToggle }) => {
  const { pathname } = useLocation();
  const title = getTitle(pathname);

  const [isDark, setIsDark] = useState(
    () => document.documentElement.classList.contains("dark")
  );

  const handleToggle = () => {
    const next = !isDark;
    applyTheme(next ? "dark" : "light");
    setIsDark(next);
  };

  return (
    <header className="h-16 bg-white dark:bg-[#111113] border-b border-gray-200 dark:border-zinc-800
      px-4 sm:px-6 flex items-center gap-3 shrink-0">
      {/* Mobile hamburger */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden p-2 rounded-lg text-gray-500 dark:text-zinc-400
          hover:bg-gray-100 dark:hover:bg-zinc-800
          hover:text-gray-900 dark:hover:text-zinc-100
          transition-colors duration-200 cursor-pointer"
        aria-label="Toggle menu"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <h1 className="text-base font-semibold text-gray-900 dark:text-zinc-50">{title}</h1>

      <div className="flex-1" />

      {/* Theme toggle */}
      <button
        onClick={handleToggle}
        className="p-2 rounded-lg text-gray-500 dark:text-zinc-400
          hover:bg-gray-100 dark:hover:bg-zinc-800
          hover:text-gray-900 dark:hover:text-zinc-100
          transition-colors duration-200 cursor-pointer"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Light mode" : "Dark mode"}
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* User avatar */}
      <div
        className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center
          text-white text-sm font-semibold ring-2 ring-blue-600/30"
        title="Signed in as you"
      >
        T
      </div>
    </header>
  );
};

export default Navbar;
