import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import TaskForm from "../components/tasks/TaskForm";
import { generateId } from "../utils/taskHelpers";

const AddTask = ({ onAdd }) => {
  const navigate = useNavigate();

  const handleSubmit = (formData) => {
    const newTask = {
      ...formData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onAdd(newTask);
    toast.success("Task added successfully!");
    navigate("/tasks");
  };

  return (
    <div className="max-w-2xl">
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6">
        <h2 className="text-base font-semibold text-gray-900 dark:text-zinc-50 mb-1">
          New Task
        </h2>
        <p className="text-sm text-gray-400 dark:text-zinc-500 mb-6">
          Fill in the details below to create a new task.
        </p>
        <TaskForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default AddTask;
