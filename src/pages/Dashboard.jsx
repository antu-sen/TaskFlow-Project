import { Link } from "react-router-dom";
import {
  ListTodo,
  CheckCircle2,
  Clock,
  Loader,
  AlertTriangle,
  TrendingUp,
  Plus,
  ArrowRight,
  Calendar,
  Bell,
} from "lucide-react";
import StatCard from "../components/ui/StatCard";
import TaskStatusBadge from "../components/tasks/TaskStatusBadge";
import EmptyState from "../components/ui/EmptyState";
import {
  isOverdue,
  formatDate,
  formatDateTime,
  isReminderMissed,
  getUpcomingTasks,
  getPriorityStyle,
} from "../utils/taskHelpers";

const Dashboard = ({ tasks }) => {
  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const pendingCount = tasks.filter((t) => t.status === "pending").length;
  const inProgressCount = tasks.filter((t) => t.status === "in-progress").length;
  const highPriorityCount = tasks.filter((t) => t.priority === "high").length;
  const completionPercent =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const upcomingTasks = getUpcomingTasks(tasks).slice(0, 4);

  const reminderTasks = tasks
    .filter((t) => t.reminderDateTime && t.status !== "completed")
    .sort((a, b) => new Date(a.reminderDateTime) - new Date(b.reminderDateTime))
    .slice(0, 5);

  const stats = [
    {
      title: "Total Tasks",
      value: totalCount,
      icon: ListTodo,
      iconBg: "bg-blue-100 dark:bg-blue-500/15",
      iconColor: "text-blue-600 dark:text-blue-400",
      to: "/tasks",
    },
    {
      title: "Completed",
      value: completedCount,
      icon: CheckCircle2,
      iconBg: "bg-green-100 dark:bg-green-500/15",
      iconColor: "text-green-600 dark:text-green-400",
      to: "/tasks/completed",
    },
    {
      title: "In Progress",
      value: inProgressCount,
      icon: Loader,
      iconBg: "bg-amber-100 dark:bg-amber-500/15",
      iconColor: "text-amber-600 dark:text-amber-400",
      to: "/tasks/in-progress",
    },
    {
      title: "Pending",
      value: pendingCount,
      icon: Clock,
      iconBg: "bg-gray-200 dark:bg-zinc-700/60",
      iconColor: "text-gray-500 dark:text-zinc-400",
      to: "/tasks/pending",
    },
    {
      title: "High Priority",
      value: highPriorityCount,
      icon: AlertTriangle,
      iconBg: "bg-red-100 dark:bg-red-500/15",
      iconColor: "text-red-600 dark:text-red-400",
      to: "/tasks/high-priority",
    },
    {
      title: "Completion Rate",
      value: `${completionPercent}%`,
      icon: TrendingUp,
      iconBg: "bg-purple-100 dark:bg-purple-500/15",
      iconColor: "text-purple-600 dark:text-purple-400",
      description: `${completedCount} of ${totalCount} tasks done`,
      to: "/tasks/completed",
    },
  ];

  if (totalCount === 0) {
    return (
      <EmptyState
        title="No tasks yet"
        description="Start building your productivity by adding your first task."
        action={
          <Link
            to="/tasks/add"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500
              text-white text-sm font-medium rounded-lg transition-all duration-200
              hover:-translate-y-px active:scale-[0.98]"
          >
            <Plus size={16} />
            Add Your First Task
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Task Reminders panel */}
      {reminderTasks.length > 0 && (
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-zinc-800">
            <div className="flex items-center gap-2">
              <Bell size={15} className="text-blue-600 dark:text-blue-400" />
              <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">Task Reminders</h2>
            </div>
            <span className="text-xs text-gray-400 dark:text-zinc-600">{reminderTasks.length} set</span>
          </div>
          <ul>
            {reminderTasks.map((task, i) => {
              const missed = isReminderMissed(task);
              return (
                <li
                  key={task.id}
                  className={i < reminderTasks.length - 1 ? "border-b border-gray-100 dark:border-zinc-800/60" : ""}
                >
                  <Link
                    to={`/tasks/${task.id}`}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors duration-200"
                  >
                    <Bell
                      size={14}
                      className={`shrink-0 ${missed ? "text-orange-500 dark:text-orange-400" : "text-blue-600 dark:text-blue-400"}`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-700 dark:text-zinc-200 truncate">{task.title}</p>
                      <p className={`text-xs mt-0.5 ${missed ? "text-orange-500 dark:text-orange-400" : "text-gray-400 dark:text-zinc-500"}`}>
                        {missed ? "Missed · " : "Reminder · "}
                        {formatDateTime(task.reminderDateTime)}
                      </p>
                    </div>
                    {missed && (
                      <span className="text-xs font-medium text-orange-500 dark:text-orange-400 shrink-0">
                        Missed
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Bottom two panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent tasks */}
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-zinc-800">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">Recent Tasks</h2>
            <Link
              to="/tasks"
              className="inline-flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400
                hover:text-blue-500 dark:hover:text-blue-300 font-medium transition-colors duration-200"
            >
              View all <ArrowRight size={12} />
            </Link>
          </div>

          {recentTasks.length === 0 ? (
            <p className="text-sm text-gray-400 dark:text-zinc-600 text-center py-8">No tasks yet.</p>
          ) : (
            <ul>
              {recentTasks.map((task, i) => (
                <li key={task.id} className={i < recentTasks.length - 1 ? "border-b border-gray-100 dark:border-zinc-800/60" : ""}>
                  <Link
                    to={`/tasks/${task.id}`}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 dark:hover:bg-zinc-800/50
                      transition-colors duration-200"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-700 dark:text-zinc-200 truncate">
                        {task.title}
                      </p>
                      <p className="text-xs text-gray-400 dark:text-zinc-600 mt-0.5">
                        {formatDate(task.dueDate)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityStyle(task.priority)}`}
                      >
                        {task.priority}
                      </span>
                      <TaskStatusBadge status={task.status} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Upcoming deadlines */}
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-zinc-800">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">
              Upcoming Deadlines
            </h2>
            <span className="text-xs text-gray-400 dark:text-zinc-600">Next 3 days</span>
          </div>

          {upcomingTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
              <Calendar size={28} className="text-gray-300 dark:text-zinc-700 mb-2" />
              <p className="text-sm text-gray-400 dark:text-zinc-600">
                No tasks due in the next 3 days.
              </p>
            </div>
          ) : (
            <ul>
              {upcomingTasks.map((task, i) => {
                const overdue = isOverdue(task);
                return (
                  <li key={task.id} className={i < upcomingTasks.length - 1 ? "border-b border-gray-100 dark:border-zinc-800/60" : ""}>
                    <Link
                      to={`/tasks/${task.id}`}
                      className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 dark:hover:bg-zinc-800/50
                        transition-colors duration-200"
                    >
                      <div
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          overdue ? "bg-red-500" : "bg-amber-400"
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-700 dark:text-zinc-200 truncate">
                          {task.title}
                        </p>
                        <p
                          className={`text-xs mt-0.5 ${
                            overdue ? "text-red-500 dark:text-red-400" : "text-gray-400 dark:text-zinc-600"
                          }`}
                        >
                          Due {formatDate(task.dueDate)}
                        </p>
                      </div>
                      <TaskStatusBadge status={task.status} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
