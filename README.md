# TaskFlow — Personal Task Management Dashboard

A beginner-friendly React project that demonstrates real-world usage of React hooks, React Router, props, event handlers, and localStorage — all without a backend, database, or complex state management library.

---

## Features

- **Dashboard** — stats overview, recent tasks, upcoming deadlines
- **All Tasks** — search, filter by status/priority/category, sort, overdue indicators
- **Add Task** — validated form, toast notification on success
- **Edit Task** — pre-filled form, updates persisted to localStorage
- **Task Details** — full task view, inline status change, delete with confirmation
- **Settings** — clear all tasks, reload demo tasks
- **404 Page** — for unmatched routes
- **Responsive** — sidebar drawer on mobile, grid layout on desktop
- **Data persistence** — all tasks survive page refresh via localStorage

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI library |
| Vite 8 | Build tool and dev server |
| Tailwind CSS v4 | Utility-first styling |
| React Router DOM | Client-side routing |
| Lucide React | Icon library |
| React Toastify | Toast notifications |

---

## Installation

```bash
# Navigate into the project directory
cd personal-deshbord

# Install dependencies
npm install
```

---

## Run Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter (oxlint)
npm run lint
```

---

## Folder Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── DashboardLayout.jsx   # Sidebar + Navbar wrapper, renders <Outlet />
│   │   ├── Sidebar.jsx           # Desktop navigation
│   │   ├── Navbar.jsx            # Top bar with page title + mobile menu button
│   │   └── MobileSidebar.jsx     # Slide-out drawer for mobile
│   ├── tasks/
│   │   ├── TaskCard.jsx          # Individual task card with actions
│   │   ├── TaskList.jsx          # Grid of TaskCards with empty state
│   │   ├── TaskForm.jsx          # Shared form for Add + Edit pages
│   │   ├── TaskFilters.jsx       # Search, filter, and sort controls
│   │   ├── TaskStatusBadge.jsx   # Colored status pill
│   │   └── DeleteTaskModal.jsx   # Confirmation modal before deleting
│   └── ui/
│       ├── Button.jsx            # Reusable button (variant + size)
│       ├── Input.jsx             # Text input with label and error
│       ├── Select.jsx            # Dropdown with label and error
│       ├── Textarea.jsx          # Multi-line input
│       ├── EmptyState.jsx        # Centered empty state with icon
│       ├── Modal.jsx             # Generic modal wrapper
│       └── StatCard.jsx          # Dashboard stat card
├── pages/
│   ├── Dashboard.jsx
│   ├── Tasks.jsx
│   ├── AddTask.jsx
│   ├── EditTask.jsx
│   ├── TaskDetails.jsx
│   ├── Settings.jsx
│   └── NotFound.jsx
├── data/
│   └── demoTasks.js             # 8 pre-built demo tasks
├── utils/
│   ├── storage.js               # localStorage read/write helpers
│   └── taskHelpers.js           # Constants, formatDate, isOverdue, etc.
├── App.jsx                      # Root component — tasks state + Routes
├── main.jsx                     # React DOM entry point
└── index.css                    # Tailwind CSS import
```

---

## How LocalStorage Works

1. **On first load** — `loadTasks()` checks localStorage for saved tasks.
   - If found: loads the saved array.
   - If not found: loads the demo tasks from `demoTasks.js`.

2. **After every change** — a `useEffect` in `App.jsx` watches the `tasks` state.
   Every time `tasks` changes (add, update, delete), `saveTasks(tasks)` writes the full array back to localStorage.

3. **On page refresh** — the same `loadTasks()` call in `useState`'s initializer reads the saved data, so nothing is lost.

```
localStorage key:   "taskflow_tasks"
localStorage value: JSON string of the tasks array
```

---

## Task Data Structure

```js
{
  id: "abc123xyz",             // unique string ID
  title: "Complete report",    // required
  description: "...",          // optional
  category: "Work",            // Work | Personal | Development | Design | Health | Finance | Other
  priority: "high",            // low | medium | high
  status: "pending",           // pending | in-progress | completed
  dueDate: "2026-07-01",       // YYYY-MM-DD, required
  createdAt: "2026-06-29T...", // ISO string
  updatedAt: "2026-06-29T...", // ISO string
}
```

---

## Learning Objectives

This project teaches:

- `useState` — managing form state, modal open/close, task list
- `useEffect` — syncing state to localStorage, locking body scroll
- Props — passing tasks and handler functions from App → pages → components
- React Router — BrowserRouter, Routes, Route, Link, NavLink, useNavigate, useParams, Outlet
- Event handlers — onChange, onClick, onSubmit
- Array methods — map(), filter(), find(), sort(), slice()
- Form validation — required fields, clear error messages
- LocalStorage — persistent client-side data storage
- Component reuse — TaskForm used for both Add and Edit pages

**See `LEARNING_GUIDE.md` for a detailed Bangla explanation of every concept.**
