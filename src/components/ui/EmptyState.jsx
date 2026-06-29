import { ClipboardList } from "lucide-react";

const EmptyState = ({
  title = "Nothing here yet",
  description = "Get started by adding your first item.",
  action,
  icon: Icon = ClipboardList,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-fade-in-up">
      <div className="w-16 h-16 bg-gray-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4 ring-1 ring-gray-200 dark:ring-zinc-700">
        <Icon size={28} className="text-gray-400 dark:text-zinc-500" />
      </div>
      <h3 className="text-base font-semibold text-gray-700 dark:text-zinc-200 mb-2">{title}</h3>
      <p className="text-sm text-gray-400 dark:text-zinc-500 mb-6 max-w-xs leading-relaxed">{description}</p>
      {action}
    </div>
  );
};

export default EmptyState;
