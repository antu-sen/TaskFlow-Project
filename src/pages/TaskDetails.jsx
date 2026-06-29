import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Calendar,
  Tag,
  BarChart2,
  CheckCircle,
  Clock,
  AlertCircle,
  Bell,
} from "lucide-react";
import Button from "../components/ui/Button";
import TaskStatusBadge from "../components/tasks/TaskStatusBadge";
import DeleteTaskModal from "../components/tasks/DeleteTaskModal";
import { useState } from "react";
import {
  formatDate,
  formatDateTime,
  isOverdue,
  isReminderMissed,
  getPriorityStyle,
  getStatusLabel,
  STATUSES,
} from "../utils/taskHelpers";

const TaskDetails = ({ tasks, onDelete, onUpdate }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-semibold text-gray-600 dark:text-zinc-300 mb-2">Task not found</p>
        <p className="text-sm text-gray-400 dark:text-zinc-500 mb-4">
          This task may have been deleted.
        </p>
        <Link
          to="/tasks"
          className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400
            hover:text-blue-500 dark:hover:text-blue-300 font-medium transition-colors duration-200"
        >
          <ArrowLeft size={16} />
          Back to Tasks
        </Link>
      </div>
    );
  }

  const overdue = isOverdue(task);

  const handleStatusChange = (newStatus) => {
    onUpdate({ ...task, status: newStatus, updatedAt: new Date().toISOString() });
    toast.success(`Status changed to "${getStatusLabel(newStatus)}".`);
  };

  const handleDeleteConfirm = () => {
    onDelete(task.id);
    toast.success(`"${task.title}" deleted.`);
    navigate("/tasks");
  };

  return (
    <div className="max-w-3xl space-y-4">
      {/* Back link */}
      <Link
        to="/tasks"
        className="inline-flex items-center gap-1.5 text-sm text-gray-400 dark:text-zinc-500
          hover:text-gray-700 dark:hover:text-zinc-300 transition-colors duration-200"
      >
        <ArrowLeft size={15} />
        Back to All Tasks
      </Link>

      {/* Main card */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden">
        {/* Header area */}
        <div className="px-6 py-5 border-b border-gray-200 dark:border-zinc-800">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <TaskStatusBadge status={task.status} />
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityStyle(task.priority)}`}
                >
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                </span>
                {overdue && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400">
                    <AlertCircle size={11} />
                    Overdue
                  </span>
                )}
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-zinc-50 leading-tight">
                {task.title}
              </h1>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link to={`/tasks/edit/${task.id}`}>
                <Button variant="secondary" size="sm">
                  <Pencil size={14} />
                  Edit
                </Button>
              </Link>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setShowDeleteModal(true)}
              >
                <Trash2 size={14} />
                Delete
              </Button>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">
          {/* Description */}
          {task.description ? (
            <div>
              <h3 className="text-xs font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-wider mb-2">
                Description
              </h3>
              <p className="text-sm text-gray-600 dark:text-zinc-300 leading-relaxed">
                {task.description}
              </p>
            </div>
          ) : (
            <p className="text-sm text-gray-400 dark:text-zinc-600 italic">No description provided.</p>
          )}

          {/* Meta info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-500/15 rounded-lg flex items-center justify-center">
                <Tag size={15} className="text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-gray-400 dark:text-zinc-500">Category</p>
                <p className="text-sm font-medium text-gray-700 dark:text-zinc-200">{task.category}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${overdue ? "bg-red-100 dark:bg-red-500/15" : "bg-gray-100 dark:bg-zinc-800"}`}>
                <Calendar size={15} className={overdue ? "text-red-600 dark:text-red-400" : "text-gray-400 dark:text-zinc-500"} />
              </div>
              <div>
                <p className="text-xs text-gray-400 dark:text-zinc-500">Due Date</p>
                <p className={`text-sm font-medium ${overdue ? "text-red-600 dark:text-red-400" : "text-gray-700 dark:text-zinc-200"}`}>
                  {formatDate(task.dueDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center">
                <Clock size={15} className="text-gray-400 dark:text-zinc-500" />
              </div>
              <div>
                <p className="text-xs text-gray-400 dark:text-zinc-500">Created</p>
                <p className="text-sm font-medium text-gray-700 dark:text-zinc-200">
                  {formatDate(task.createdAt?.slice(0, 10))}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center">
                <BarChart2 size={15} className="text-gray-400 dark:text-zinc-500" />
              </div>
              <div>
                <p className="text-xs text-gray-400 dark:text-zinc-500">Last Updated</p>
                <p className="text-sm font-medium text-gray-700 dark:text-zinc-200">
                  {formatDate(task.updatedAt?.slice(0, 10))}
                </p>
              </div>
            </div>

            {task.reminderDateTime && task.status !== "completed" && (
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isReminderMissed(task)
                      ? "bg-orange-100 dark:bg-orange-500/15"
                      : "bg-blue-100 dark:bg-blue-500/15"
                  }`}
                >
                  <Bell
                    size={15}
                    className={isReminderMissed(task) ? "text-orange-600 dark:text-orange-400" : "text-blue-600 dark:text-blue-400"}
                  />
                </div>
                <div>
                  <p className="text-xs text-gray-400 dark:text-zinc-500">Reminder</p>
                  <p
                    className={`text-sm font-medium ${
                      isReminderMissed(task) ? "text-orange-600 dark:text-orange-400" : "text-gray-700 dark:text-zinc-200"
                    }`}
                  >
                    {isReminderMissed(task) ? "Missed · " : ""}
                    {formatDateTime(task.reminderDateTime)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Change status section */}
          <div className="border-t border-gray-200 dark:border-zinc-800 pt-5">
            <h3 className="text-xs font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-wider mb-3">
              Change Status
            </h3>
            <div className="flex flex-wrap gap-2">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(s)}
                  disabled={task.status === s}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium
                    transition-all duration-200 cursor-pointer disabled:cursor-default
                    ${
                      task.status === s
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400 hover:bg-gray-200 dark:hover:bg-zinc-700 hover:text-gray-700 dark:hover:text-zinc-200"
                    }`}
                >
                  {s === "completed" && <CheckCircle size={14} />}
                  {s === "in-progress" && <Clock size={14} />}
                  {s === "pending" && <AlertCircle size={14} />}
                  {getStatusLabel(s)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <DeleteTaskModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        taskTitle={task.title}
      />
    </div>
  );
};

export default TaskDetails;
