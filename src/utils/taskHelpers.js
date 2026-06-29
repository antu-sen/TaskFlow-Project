export const CATEGORIES = [
  "Work",
  "Personal",
  "Development",
  "Design",
  "Health",
  "Finance",
  "Other",
];

export const PRIORITIES = ["low", "medium", "high"];

export const STATUSES = ["pending", "in-progress", "completed"];

// Generate a unique ID using current timestamp + random string
export const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2);

// A task is overdue if its due date is before today and it is not completed
export const isOverdue = (task) => {
  if (task.status === "completed") return false;
  if (!task.dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(task.dueDate + "T00:00:00");
  return due < today;
};

// Format a YYYY-MM-DD date string for display (e.g. "Jun 29, 2026")
export const formatDate = (dateString) => {
  if (!dateString) return "No date";
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Returns Tailwind classes for the status badge
export const getStatusStyle = (status) => {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400";
    case "in-progress":
      return "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400";
    case "pending":
    default:
      return "bg-gray-100 text-gray-500 dark:bg-zinc-700/60 dark:text-zinc-300";
  }
};

// Returns Tailwind classes for the priority badge
export const getPriorityStyle = (priority) => {
  switch (priority) {
    case "high":
      return "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400";
    case "medium":
      return "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400";
    case "low":
    default:
      return "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400";
  }
};

// Returns the left-border color for priority indicator on cards
export const getPriorityBorder = (priority) => {
  switch (priority) {
    case "high":
      return "border-l-red-500";
    case "medium":
      return "border-l-amber-500";
    case "low":
    default:
      return "border-l-green-500";
  }
};

// Human-readable label for a status value
export const getStatusLabel = (status) => {
  switch (status) {
    case "in-progress":
      return "In Progress";
    case "completed":
      return "Completed";
    case "pending":
    default:
      return "Pending";
  }
};

// Format a datetime-local string (YYYY-MM-DDTHH:MM) for display, e.g. "Jun 30, 9:00 AM"
export const formatDateTime = (datetimeString) => {
  if (!datetimeString) return "";
  return new Date(datetimeString).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

// A reminder is "missed" when its time has passed and the task is not completed
export const isReminderMissed = (task) => {
  if (!task.reminderDateTime) return false;
  if (task.status === "completed") return false;
  return new Date(task.reminderDateTime) < new Date();
};

// Returns tasks due within the next 3 days that are not yet completed
export const getUpcomingTasks = (tasks) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const soon = new Date(today);
  soon.setDate(today.getDate() + 3);
  return tasks.filter((t) => {
    if (t.status === "completed") return false;
    if (!t.dueDate) return false;
    const due = new Date(t.dueDate + "T00:00:00");
    return due >= today && due <= soon;
  });
};
