import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Select from "../ui/Select";
import Button from "../ui/Button";
import { CATEGORIES, PRIORITIES, STATUSES, getStatusLabel } from "../../utils/taskHelpers";

const DEFAULT_FORM = {
  title: "",
  description: "",
  category: "Work",
  priority: "medium",
  status: "pending",
  dueDate: "",
  reminderDateTime: "",
};

const TaskForm = ({ initialData, onSubmit, isEditing = false }) => {
  // Initialize form with existing task data (edit) or default values (add)
  const [formData, setFormData] = useState(() => ({
    ...DEFAULT_FORM,
    ...(initialData || {}),
  }));

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  // Update a single field and clear its error
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validate required fields before submitting
  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = "Task title is required.";
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters.";
    }
    if (!formData.dueDate) {
      newErrors.dueDate = "Due date is required.";
    }
    if (!formData.category) {
      newErrors.category = "Please select a category.";
    }
    if (formData.reminderDateTime && formData.dueDate) {
      const reminder = new Date(formData.reminderDateTime);
      const due = new Date(formData.dueDate + "T23:59:59");
      if (reminder > due) {
        newErrors.reminderDateTime = "Reminder must be on or before the due date.";
      }
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    await onSubmit(formData);
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Title */}
      <Input
        label="Task Title"
        name="title"
        type="text"
        placeholder="e.g. Complete project report"
        value={formData.title}
        onChange={handleChange}
        error={errors.title}
        required
      />

      {/* Description */}
      <Textarea
        label="Description"
        name="description"
        placeholder="Add details about this task (optional)..."
        value={formData.description}
        onChange={handleChange}
      />

      {/* Row: Category + Priority */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          error={errors.category}
          required
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Select>

        <Select
          label="Priority"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </option>
          ))}
        </Select>
      </div>

      {/* Row: Status + Due Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {getStatusLabel(s)}
            </option>
          ))}
        </Select>

        <Input
          label="Due Date"
          name="dueDate"
          type="date"
          value={formData.dueDate}
          onChange={handleChange}
          error={errors.dueDate}
          required
        />
      </div>

      {/* Reminder (optional) */}
      <div className="space-y-1.5">
        <div>
          <p className="text-sm font-medium text-zinc-300">
            Reminder{" "}
            <span className="text-zinc-600 font-normal text-xs">(optional)</span>
          </p>
          <p className="text-xs text-zinc-600 mt-0.5">
            Get notified at this time — must be on or before the due date.
          </p>
        </div>
        <Input
          name="reminderDateTime"
          type="datetime-local"
          value={formData.reminderDateTime}
          onChange={handleChange}
          error={errors.reminderDateTime}
          max={formData.dueDate ? `${formData.dueDate}T23:59` : undefined}
        />
        {formData.reminderDateTime && (
          <button
            type="button"
            onClick={() => {
              setFormData((prev) => ({ ...prev, reminderDateTime: "" }));
              setErrors((prev) => ({ ...prev, reminderDateTime: "" }));
            }}
            className="text-xs text-red-400 hover:text-red-300 transition-colors duration-200"
          >
            Remove reminder
          </button>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" disabled={isSubmitting} size="md">
          {isSubmitting
            ? isEditing
              ? "Saving..."
              : "Adding..."
            : isEditing
            ? "Save Changes"
            : "Add Task"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => navigate(-1)}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;
