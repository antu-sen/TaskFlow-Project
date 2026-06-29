import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft } from "lucide-react";
import TaskForm from "../components/tasks/TaskForm";

const EditTask = ({ tasks, onUpdate }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-semibold text-gray-600 dark:text-zinc-300 mb-2">Task not found</p>
        <p className="text-sm text-gray-400 dark:text-zinc-500 mb-4">
          The task you&apos;re trying to edit does not exist.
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

  const handleSubmit = (formData) => {
    const updatedTask = {
      ...task,
      ...formData,
      updatedAt: new Date().toISOString(),
    };

    onUpdate(updatedTask);
    toast.success("Task updated successfully!");
    navigate(`/tasks/${task.id}`);
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-4">
        <Link
          to={`/tasks/${task.id}`}
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 dark:text-zinc-500
            hover:text-gray-700 dark:hover:text-zinc-300 transition-colors duration-200"
        >
          <ArrowLeft size={15} />
          Back to task
        </Link>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6">
        <h2 className="text-base font-semibold text-gray-900 dark:text-zinc-50 mb-1">
          Edit Task
        </h2>
        <p className="text-sm text-gray-400 dark:text-zinc-500 mb-6">
          Update the details for &ldquo;{task.title}&rdquo;.
        </p>
        <TaskForm
          initialData={task}
          onSubmit={handleSubmit}
          isEditing={true}
        />
      </div>
    </div>
  );
};

export default EditTask;
