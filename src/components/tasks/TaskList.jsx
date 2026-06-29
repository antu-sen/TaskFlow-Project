import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import TaskCard from "./TaskCard";
import EmptyState from "../ui/EmptyState";

const TaskList = ({ tasks, onDelete, onMarkComplete }) => {
  if (tasks.length === 0) {
    return (
      <EmptyState
        title="No tasks found"
        description="Try adjusting your filters, or add a new task to get started."
        action={
          <Link
            to="/tasks/add"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700
              text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Plus size={16} />
            Add New Task
          </Link>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onDelete={onDelete}
          onMarkComplete={onMarkComplete}
        />
      ))}
    </div>
  );
};

export default TaskList;
