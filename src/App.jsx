import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { loadTasks, saveTasks } from "./utils/storage";
import { demoTasks } from "./data/demoTasks";
import { useReminderChecker } from "./hooks/useReminderChecker";

import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import FilteredTasksPage from "./pages/FilteredTasksPage";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";
import TaskDetails from "./pages/TaskDetails";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

// Stable filter functions — defined outside the component so they never
// change reference between renders and are easy to read at a glance.
const filterCompleted   = (t) => t.status === "completed";
const filterInProgress  = (t) => t.status === "in-progress";
const filterPending     = (t) => t.status === "pending";
const filterHighPriority = (t) => t.priority === "high";

const App = () => {
  // Load tasks from localStorage on first render.
  // If nothing is stored yet (null), use the demo tasks.
  const [tasks, setTasks] = useState(() => {
    const stored = loadTasks();
    return stored !== null ? stored : demoTasks;
  });

  // Every time tasks changes, save the new array to localStorage.
  // This is the key to data persistence — nothing is lost on refresh.
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Add a new task to the beginning of the list
  const addTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  // Replace a task with an updated version (matched by id)
  const updateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === updatedTask.id ? updatedTask : t))
    );
  };

  // Remove a task by its id
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Remove every task
  const clearAllTasks = () => {
    setTasks([]);
  };

  // Replace current tasks with the demo set
  const resetDemoTasks = () => {
    setTasks(demoTasks);
  };

  // Polls every 30 s — fires toast + browser notification when a reminder is due
  useReminderChecker(tasks);

  return (
    <BrowserRouter>
      {/* Toast notifications appear in the top-right corner */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
      />

      <Routes>
        {/* All pages that share the sidebar+navbar layout */}
        <Route element={<DashboardLayout />}>
          <Route index element={<Dashboard tasks={tasks} />} />
          <Route
            path="/tasks"
            element={
              <Tasks tasks={tasks} onDelete={deleteTask} onUpdate={updateTask} />
            }
          />
          <Route
            path="/tasks/add"
            element={<AddTask onAdd={addTask} />}
          />
          <Route
            path="/tasks/edit/:id"
            element={<EditTask tasks={tasks} onUpdate={updateTask} />}
          />

          {/* Filtered views — must come before /tasks/:id so they match first */}
          <Route
            path="/tasks/completed"
            element={
              <FilteredTasksPage
                title="Completed Tasks"
                description="All tasks you have finished."
                filterFn={filterCompleted}
                emptyTitle="No completed tasks yet"
                emptyDescription="Finish a task and mark it complete — it will appear here."
                tasks={tasks}
                onDelete={deleteTask}
                onUpdate={updateTask}
              />
            }
          />
          <Route
            path="/tasks/in-progress"
            element={
              <FilteredTasksPage
                title="In Progress"
                description="Tasks you are actively working on right now."
                filterFn={filterInProgress}
                emptyTitle="Nothing in progress"
                emptyDescription="Set a task's status to 'In Progress' to track active work here."
                tasks={tasks}
                onDelete={deleteTask}
                onUpdate={updateTask}
              />
            }
          />
          <Route
            path="/tasks/pending"
            element={
              <FilteredTasksPage
                title="Pending Tasks"
                description="Tasks that are waiting to be started."
                filterFn={filterPending}
                emptyTitle="No pending tasks"
                emptyDescription="Great work! Every task has been started or completed."
                tasks={tasks}
                onDelete={deleteTask}
                onUpdate={updateTask}
              />
            }
          />
          <Route
            path="/tasks/high-priority"
            element={
              <FilteredTasksPage
                title="High Priority"
                description="Tasks that need your attention the most."
                filterFn={filterHighPriority}
                emptyTitle="No high-priority tasks"
                emptyDescription="No tasks are marked as high priority right now."
                tasks={tasks}
                onDelete={deleteTask}
                onUpdate={updateTask}
              />
            }
          />

          <Route
            path="/tasks/:id"
            element={
              <TaskDetails
                tasks={tasks}
                onDelete={deleteTask}
                onUpdate={updateTask}
              />
            }
          />
          <Route
            path="/settings"
            element={
              <Settings
                onClear={clearAllTasks}
                onReset={resetDemoTasks}
                taskCount={tasks.length}
              />
            }
          />
        </Route>

        {/* 404 — does NOT use the dashboard layout */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
