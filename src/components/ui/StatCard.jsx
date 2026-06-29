import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const StatCard = ({ title, value, icon: Icon, iconBg, iconColor, description, to }) => {
  const Wrapper = to ? Link : "div";

  return (
    <Wrapper
      {...(to ? { to } : {})}
      className={`bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-5
        flex items-center gap-4 hover:border-gray-300 dark:hover:border-zinc-700
        transition-all duration-200 group
        ${to
          ? "cursor-pointer hover:-translate-y-px hover:shadow-lg hover:shadow-gray-200/80 dark:hover:shadow-black/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-1 focus:ring-offset-white dark:focus:ring-offset-zinc-900"
          : ""
        }`}
    >
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0
          transition-transform duration-200 group-hover:scale-105 ${iconBg}`}
      >
        <Icon size={22} className={iconColor} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium truncate">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-zinc-50 leading-tight">{value}</p>
        {description && (
          <p className="text-xs text-gray-400 dark:text-zinc-600 mt-0.5">{description}</p>
        )}
      </div>

      {to && (
        <ArrowRight
          size={15}
          className="shrink-0 text-gray-300 dark:text-zinc-700 group-hover:text-gray-500 dark:group-hover:text-zinc-400
            transition-colors duration-200"
        />
      )}
    </Wrapper>
  );
};

export default StatCard;
