import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { toast } from "react-toastify";
import TaskFilters from "../components/tasks/TaskFilters";
import TaskList from "../components/tasks/TaskList";
import DeleteTaskModal from "../components/tasks/DeleteTaskModal";

const DEFAULT_FILTERS = {
  search: "",
  status: "",
  priority: "",
  category: "",
  sortBy: "newest",
};

const Tasks = ({ tasks, onDelete, onUpdate }) => {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const filteredTasks = tasks
    .filter((task) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const matchesTitle = task.title.toLowerCase().includes(q);
        const matchesDesc = task.description.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc) return false;
      }
      if (filters.status && task.status !== filters.status) return false;
      if (filters.priority && task.priority !== filters.priority) return false;
      if (filters.category && task.category !== filters.category) return false;
      return true;
    })
    .sort((a, b) => {
      if (filters.sortBy === "newest")
        return new Date(b.createdAt) - new Date(a.createdAt);
      if (filters.sortBy === "oldest")
        return new Date(a.createdAt) - new Date(b.createdAt);
      if (filters.sortBy === "dueDate")
        return new Date(a.dueDate) - new Date(b.dueDate);
      return 0;
    });

  const handleMarkComplete = (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    onUpdate({ ...task, status: "completed", updatedAt: new Date().toISOString() });
    toast.success("Task marked as completed!");
  };

  const handleDeleteClick = (task) => {
    setTaskToDelete(task);
  };

  const handleDeleteConfirm = () => {
    if (!taskToDelete) return;
    onDelete(taskToDelete.id);
    toast.success(`"${taskToDelete.title}" deleted.`);
    setTaskToDelete(null);
  };

  return (
    <div className="space-y-4">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400 dark:text-zinc-500">
          {tasks.length} total task{tasks.length !== 1 ? "s" : ""}
        </p>
        <Link
          to="/tasks/add"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500
            text-white text-sm font-medium rounded-lg transition-all duration-200
            hover:-translate-y-px active:scale-[0.98]"
        >
          <Plus size={16} />
          Add Task
        </Link>
      </div>

      <TaskFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
        resultCount={filteredTasks.length}
        totalCount={tasks.length}
      />

      <TaskList
        tasks={filteredTasks}
        onDelete={handleDeleteClick}
        onMarkComplete={handleMarkComplete}
      />

      <DeleteTaskModal
        isOpen={taskToDelete !== null}
        onClose={() => setTaskToDelete(null)}
        onConfirm={handleDeleteConfirm}
        taskTitle={taskToDelete?.title ?? ""}
      />
    </div>
  );
};

export default Tasks;
