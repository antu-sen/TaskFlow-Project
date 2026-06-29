import { useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  CheckSquare,
  PlusCircle,
  Settings,
  X,
  Zap,
} from "lucide-react";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/tasks", icon: CheckSquare, label: "All Tasks", end: false },
  { to: "/tasks/add", icon: PlusCircle, label: "Add Task", end: false },
  { to: "/settings", icon: Settings, label: "Settings", end: false },
];

const MobileSidebar = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex lg:hidden">
      <div
        className="absolute inset-0 bg-black/50 dark:bg-black/70 animate-overlay-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative w-64 bg-white dark:bg-[#111113] border-r border-gray-200 dark:border-zinc-800 flex flex-col h-full shadow-2xl">
        <div className="h-16 flex items-center justify-between px-5 border-b border-gray-200 dark:border-zinc-800 shrink-0">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center
              group-hover:bg-blue-500 transition-colors duration-200">
              <Zap size={17} className="text-white" />
            </div>
            <span className="text-base font-bold text-gray-900 dark:text-zinc-50 tracking-tight">
              TaskFlow
            </span>
          </Link>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-500 dark:text-zinc-400
              hover:text-gray-900 dark:hover:text-zinc-100
              hover:bg-gray-100 dark:hover:bg-zinc-800
              transition-colors duration-200 cursor-pointer"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-0.5">
            {navItems.map(({ to, icon: Icon, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={onClose}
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
      </aside>
    </div>
  );
};

export default MobileSidebar;
