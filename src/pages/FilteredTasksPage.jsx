import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, Plus, Search } from "lucide-react";
import TaskList from "../components/tasks/TaskList";
import DeleteTaskModal from "../components/tasks/DeleteTaskModal";
import EmptyState from "../components/ui/EmptyState";

const selectCls = `px-3 py-2 border border-gray-300 dark:border-zinc-700 rounded-lg text-sm
  bg-white dark:bg-zinc-800 text-gray-700 dark:text-zinc-200
  focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer
  transition-colors duration-200 hover:border-gray-400 dark:hover:border-zinc-600
  [color-scheme:light] dark:[color-scheme:dark] shrink-0`;

const FilteredTasksPage = ({
  title,
  description,
  filterFn,
  emptyTitle,
  emptyDescription,
  tasks,
  onDelete,
  onUpdate,
}) => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [taskToDelete, setTaskToDelete] = useState(null);

  const baseTasks = tasks.filter(filterFn);

  const displayedTasks = baseTasks
    .filter((task) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        task.title.toLowerCase().includes(q) ||
        task.description.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === "dueDate")
        return new Date(a.dueDate + "T00:00:00") - new Date(b.dueDate + "T00:00:00");
      return 0;
    });

  const handleMarkComplete = (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    onUpdate({ ...task, status: "completed", updatedAt: new Date().toISOString() });
    toast.success("Task marked as completed!");
  };

  const handleDeleteClick = (task) => setTaskToDelete(task);

  const handleDeleteConfirm = () => {
    if (!taskToDelete) return;
    onDelete(taskToDelete.id);
    toast.success(`"${taskToDelete.title}" deleted.`);
    setTaskToDelete(null);
  };

  return (
    <div className="space-y-4">
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-gray-400 dark:text-zinc-500
          hover:text-gray-700 dark:hover:text-zinc-300 transition-colors duration-200"
      >
        <ArrowLeft size={15} />
        Back to Dashboard
      </Link>

      {/* Page header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-zinc-50">{title}</h1>
          <p className="text-sm text-gray-400 dark:text-zinc-500 mt-1">{description}</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-sm text-gray-400 dark:text-zinc-600">
            {baseTasks.length} task{baseTasks.length !== 1 ? "s" : ""}
          </span>
          <Link
            to="/tasks/add"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600
              hover:bg-blue-500 text-white text-sm font-medium rounded-lg
              transition-all duration-200 hover:-translate-y-px active:scale-[0.98]"
          >
            <Plus size={16} />
            Add Task
          </Link>
        </div>
      </div>

      {/* Search + Sort bar */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-4 space-y-3">
        <div className="flex gap-2">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search by title or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-zinc-700
                bg-white dark:bg-zinc-800/80 rounded-lg text-sm
                text-gray-900 dark:text-zinc-100
                placeholder-gray-400 dark:placeholder-zinc-600
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                hover:border-gray-400 dark:hover:border-zinc-600 transition-colors duration-200"
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={selectCls}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="dueDate">By Due Date</option>
          </select>
        </div>

        <p className="text-xs text-gray-400 dark:text-zinc-600">
          Showing{" "}
          <span className="font-semibold text-gray-600 dark:text-zinc-400">{displayedTasks.length}</span>{" "}
          of{" "}
          <span className="font-semibold text-gray-600 dark:text-zinc-400">{baseTasks.length}</span>{" "}
          tasks
        </p>
      </div>

      {/* Task content */}
      {baseTasks.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          action={
            <Link
              to="/tasks/add"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600
                hover:bg-blue-500 text-white text-sm font-medium rounded-lg
                transition-all duration-200 hover:-translate-y-px active:scale-[0.98]"
            >
              <Plus size={16} />
              Add a Task
            </Link>
          }
        />
      ) : (
        <TaskList
          tasks={displayedTasks}
          onDelete={handleDeleteClick}
          onMarkComplete={handleMarkComplete}
        />
      )}

      <DeleteTaskModal
        isOpen={taskToDelete !== null}
        onClose={() => setTaskToDelete(null)}
        onConfirm={handleDeleteConfirm}
        taskTitle={taskToDelete?.title ?? ""}
      />
    </div>
  );
};

export default FilteredTasksPage;
