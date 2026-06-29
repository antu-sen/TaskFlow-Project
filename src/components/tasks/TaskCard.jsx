import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2, CheckCircle, Clock, AlertCircle, Bell } from "lucide-react";
import TaskStatusBadge from "./TaskStatusBadge";
import {
  getPriorityStyle,
  getPriorityBorder,
  formatDate,
  formatDateTime,
  isOverdue,
  isReminderMissed,
} from "../../utils/taskHelpers";

const TaskCard = ({ task, onDelete, onMarkComplete }) => {
  const overdue = isOverdue(task);

  return (
    <div
      className={`bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 border-l-4
        ${getPriorityBorder(task.priority)}
        hover:border-gray-300 dark:hover:border-zinc-700 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-black/30
        transition-all duration-200`}
    >
      <div className="p-4">
        {/* Top row: title + overdue badge */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <Link
            to={`/tasks/${task.id}`}
            className="text-sm font-semibold text-gray-800 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400
              transition-colors duration-200 leading-tight line-clamp-2"
          >
            {task.title}
          </Link>
          {overdue && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400 shrink-0">
              <AlertCircle size={11} />
              Overdue
            </span>
          )}
        </div>

        {/* Description */}
        {task.description && (
          <p className="text-xs text-gray-400 dark:text-zinc-500 mb-3 line-clamp-2 leading-relaxed">
            {task.description}
          </p>
        )}

        {/* Badges: status + priority + category */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <TaskStatusBadge status={task.status} />
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityStyle(task.priority)}`}
          >
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
            {task.category}
          </span>
        </div>

        {/* Due date */}
        <div
          className={`flex items-center gap-1 text-xs ${overdue ? "text-red-500 dark:text-red-400" : "text-gray-400 dark:text-zinc-600"}`}
        >
          <Clock size={12} />
          <span>Due {formatDate(task.dueDate)}</span>
        </div>

        {/* Reminder indicator */}
        {task.reminderDateTime && task.status !== "completed" && (
          <div
            className={`flex items-center gap-1 text-xs mt-1 ${
              isReminderMissed(task)
                ? "text-orange-500 dark:text-orange-400"
                : "text-blue-500/70 dark:text-blue-400/70"
            }`}
          >
            <Bell size={11} />
            <span>
              {isReminderMissed(task) ? "Missed · " : "Reminder · "}
              {formatDateTime(task.reminderDateTime)}
            </span>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-0.5 px-3 py-2 border-t border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-800/40 rounded-b-xl">
        <Link
          to={`/tasks/${task.id}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium
            text-gray-400 dark:text-zinc-500 hover:text-blue-600 dark:hover:text-blue-400
            hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg
            transition-all duration-200"
          title="View task"
        >
          <Eye size={13} />
          View
        </Link>

        <Link
          to={`/tasks/edit/${task.id}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium
            text-gray-400 dark:text-zinc-500 hover:text-amber-600 dark:hover:text-amber-400
            hover:bg-amber-50 dark:hover:bg-amber-500/10 rounded-lg
            transition-all duration-200"
          title="Edit task"
        >
          <Pencil size={13} />
          Edit
        </Link>

        {task.status !== "completed" && (
          <button
            onClick={() => onMarkComplete(task.id)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium
              text-gray-400 dark:text-zinc-500 hover:text-green-600 dark:hover:text-green-400
              hover:bg-green-50 dark:hover:bg-green-500/10 rounded-lg
              transition-all duration-200 cursor-pointer"
            title="Mark as completed"
          >
            <CheckCircle size={13} />
            Done
          </button>
        )}

        <button
          onClick={() => onDelete(task)}
          className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium
            text-gray-400 dark:text-zinc-600 hover:text-red-600 dark:hover:text-red-400
            hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg
            transition-all duration-200 cursor-pointer"
          title="Delete task"
        >
          <Trash2 size={13} />
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
