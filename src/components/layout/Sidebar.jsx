import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  CheckSquare,
  PlusCircle,
  Settings,
  Zap,
} from "lucide-react";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/tasks", icon: CheckSquare, label: "All Tasks", end: false },
  { to: "/tasks/add", icon: PlusCircle, label: "Add Task", end: false },
  { to: "/settings", icon: Settings, label: "Settings", end: false },
];

const Sidebar = () => {
  return (
    <aside className="w-60 bg-white dark:bg-[#111113] border-r border-gray-200 dark:border-zinc-800 flex flex-col h-full">
      <Link
        to="/"
        className="h-16 flex items-center gap-2.5 px-5 border-b border-gray-200 dark:border-zinc-800 shrink-0
          hover:bg-gray-100/60 dark:hover:bg-zinc-800/40 transition-colors duration-200 group"
      >
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center
          group-hover:bg-blue-500 transition-colors duration-200">
          <Zap size={17} className="text-white" />
        </div>
        <span className="text-base font-bold text-gray-900 dark:text-zinc-50 tracking-tight">
          TaskFlow
        </span>
      </Link>

      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <p className="text-xs font-semibold text-gray-400 dark:text-zinc-600 uppercase tracking-wider px-3 mb-2">
          Menu
        </p>
        <ul className="space-y-0.5">
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200 ${
                    isActive
                      ? "bg-blue-50 text-blue-600 dark:bg-blue-600/15 dark:text-blue-400"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={18}
                      className={`shrink-0 transition-colors duration-200 ${
                        isActive
                          ? "text-blue-600 dark:text-blue-400"
                          : "text-gray-400 dark:text-zinc-500"
                      }`}
                    />
                    {label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-5 py-4 border-t border-gray-200 dark:border-zinc-800">
        <p className="text-xs text-gray-400 dark:text-zinc-600">TaskFlow v1.0.0</p>
        <p className="text-xs text-gray-300 dark:text-zinc-700">Personal Task Manager</p>
      </div>
    </aside>
  );
};

export default Sidebar;
