# TaskFlow — বাংলায় React শেখার গাইড

এই গাইডটি TaskFlow প্রজেক্টের প্রতিটি গুরুত্বপূর্ণ React কনসেপ্ট সহজ বাংলায় ব্যাখ্যা করে।
প্রতিটি সেকশনে **ফাইলের নাম, ফাংশনের নাম, ইনপুট, আউটপুট, এবং UI রি-রেন্ডারের কারণ** বলা আছে।

---

## ১. প্রজেক্ট কীভাবে শুরু হয় — `main.jsx`

**ফাইল:** `src/main.jsx`

```jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

**কী হয়:**
- ব্রাউজার `index.html` লোড করে।
- `index.html`-এ `<div id="root"></div>` থাকে।
- `main.jsx` সেই `root` div-এর ভেতরে পুরো React অ্যাপ ঢুকিয়ে দেয়।
- `<App />` হলো পুরো প্রজেক্টের শুরু।
- `StrictMode` ডেভেলপমেন্টে অতিরিক্ত সতর্কতা দেখায়।

**বাস্তব উদাহরণ:** ধরো তুমি একটা ছবি দেওয়ালে লাগাচ্ছ। দেওয়াল হলো `index.html`, ছবি হলো `<App />`, আর ঠেলে দেওয়ার কাজ করে `createRoot().render()`।

---

## ২. React Router কীভাবে কাজ করে — `App.jsx`

**ফাইল:** `src/App.jsx`

App.jsx পুরো অ্যাপের "মূল নিয়ন্ত্রক"। এটি দুটো কাজ করে:
1. সব টাস্কের ডেটা ধরে রাখে (`useState`)
2. URL অনুযায়ী কোন পেজ দেখাবে সেটা ঠিক করে (React Router)

```jsx
<BrowserRouter>
  <Routes>
    <Route element={<DashboardLayout />}>
      <Route index element={<Dashboard tasks={tasks} />} />
      <Route path="/tasks" element={<Tasks tasks={tasks} ... />} />
      <Route path="/tasks/add" element={<AddTask onAdd={addTask} />} />
      <Route path="/tasks/edit/:id" element={<EditTask ... />} />
      <Route path="/tasks/:id" element={<TaskDetails ... />} />
      <Route path="/settings" element={<Settings ... />} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes>
</BrowserRouter>
```

**React Router কীভাবে কাজ করে:**
- `BrowserRouter` পুরো অ্যাপকে routing-এর জন্য প্রস্তুত করে।
- `Routes` URL মিলিয়ে সঠিক `Route` খোঁজে।
- `Route path="/tasks"` মানে: URL যদি `/tasks` হয়, তাহলে `<Tasks>` কম্পোনেন্ট দেখাও।
- `Route path="/tasks/:id"` — `:id` একটি dynamic segment, যেকোনো টাস্কের ID হতে পারে।
- `Route path="*"` মানে: কোনো URL match না হলে NotFound দেখাও।

**বাস্তব উদাহরণ:** ধরো তুমি একটা বইয়ের সূচিপত্র দেখছ। URL হলো পেজ নম্বর, Router হলো সূচিপত্র — কোন নম্বরে কোন চ্যাপ্টার আছে সেটা বলে।

---

## ৩. DashboardLayout কীভাবে কাজ করে

**ফাইল:** `src/components/layout/DashboardLayout.jsx`

```jsx
const DashboardLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen">
      <Sidebar />           {/* বাম পাশের মেনু */}
      <MobileSidebar />     {/* মোবাইলের স্লাইড মেনু */}
      <div className="flex flex-col flex-1">
        <Navbar />          {/* উপরের বার */}
        <main>
          <Outlet />        {/* এখানে চাইল্ড পেজ রেন্ডার হয় */}
        </main>
      </div>
    </div>
  );
};
```

**`<Outlet />`** হলো সবচেয়ে গুরুত্বপূর্ণ অংশ:
- React Router যখন দেখে URL `/tasks`, সে `DashboardLayout`-এর ভেতরে `<Tasks>` কম্পোনেন্ট বসিয়ে দেয় `<Outlet />`-এর জায়গায়।
- মানে Sidebar আর Navbar সবসময় থাকে, শুধু মাঝখানের অংশ বদলায়।

**বাস্তব উদাহরণ:** ধরো একটা ওয়েবসাইটের header আর footer সবসময় একই থাকে, কিন্তু মাঝে content বদলায়। `<Outlet />` সেই মাঝের content।

---

## ৪. টাস্ক ডেটা কোথায় থাকে

**ফাইল:** `src/App.jsx`, `src/utils/storage.js`, `src/data/demoTasks.js`

সমস্ত টাস্ক `App.jsx`-এ `useState` দিয়ে রাখা হয়:

```jsx
const [tasks, setTasks] = useState(() => {
  const stored = loadTasks(); // localStorage থেকে পড়া
  return stored !== null ? stored : demoTasks; // যদি কিছু না থাকে, demo দেখাও
});
```

**ডেটার পথ:**
```
localStorage → loadTasks() → useState(tasks) → props দিয়ে পেজে → UI
```

**প্রতিটি task অবজেক্টে থাকে:**
```js
{
  id: "abc123",           // unique identifier
  title: "Task name",     // শিরোনাম
  description: "...",     // বিস্তারিত
  category: "Work",       // ক্যাটাগরি
  priority: "high",       // গুরুত্ব
  status: "pending",      // অবস্থা
  dueDate: "2026-07-01",  // শেষ তারিখ
  createdAt: "...",       // তৈরির সময়
  updatedAt: "...",       // সর্বশেষ পরিবর্তনের সময়
}
```

---

## ৫. `useState` কীভাবে ব্যবহার হয়

**ফাইল:** প্রায় সব ফাইলে

`useState` হলো React-এর সবচেয়ে মৌলিক hook। এটি কোনো মান মনে রাখে এবং সেই মান বদলালে UI আপডেট করে।

**সাধারণ রূপ:**
```jsx
const [মান, মান_বদলানোর_ফাংশন] = useState(শুরুর_মান);
```

**প্রজেক্টে ব্যবহার:**

```jsx
// App.jsx — সব টাস্কের list ধরে রাখে
const [tasks, setTasks] = useState([]);

// Tasks.jsx — search/filter/sort এর মান ধরে রাখে
const [filters, setFilters] = useState({ search: "", status: "", ... });

// TaskDetails.jsx — delete modal খোলা/বন্ধ ট্র্যাক করে
const [showDeleteModal, setShowDeleteModal] = useState(false);

// TaskForm.jsx — form-এর প্রতিটি ইনপুটের মান ধরে রাখে
const [formData, setFormData] = useState({ title: "", category: "Work", ... });
```

**কেন UI রি-রেন্ডার হয়:**
- যখনই `setTasks(...)` বা `setFilters(...)` ডাকা হয়, React পুরো কম্পোনেন্টটি আবার রেন্ডার করে নতুন মান দিয়ে।
- এটি **ম্যাজিক নয়** — শুধু React জানে যে state বদলালে আবার ছবি আঁকতে হবে।

**বাস্তব উদাহরণ:** `useState` হলো একটা whiteboard। তুমি কিছু লিখলে সবাই নতুন লেখা দেখতে পায়।

---

## ৬. `useEffect` কীভাবে ব্যবহার হয়

**ফাইল:** `src/App.jsx`, `src/components/ui/Modal.jsx`, `src/components/layout/MobileSidebar.jsx`

`useEffect` তখন কাজ করে যখন কোনো নির্দিষ্ট মান বদলায়।

**App.jsx — tasks বদলালে localStorage-এ save করে:**

```jsx
// ফাংশন: side effect — localStorage আপডেট
// ইনপুট: tasks array (dependency)
// আউটপুট: localStorage-এ নতুন tasks সংরক্ষিত হয়
// UI রি-রেন্ডার: হয় না, কিন্তু data persist হয়

useEffect(() => {
  saveTasks(tasks);
}, [tasks]); // [tasks] মানে: tasks বদলালেই এই কোড চলবে
```

**Modal.jsx — modal খুললে body scroll বন্ধ করে:**

```jsx
useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = "hidden"; // scroll বন্ধ
  } else {
    document.body.style.overflow = "";       // scroll চালু
  }
  return () => {
    document.body.style.overflow = ""; // cleanup: component unmount হলে
  };
}, [isOpen]);
```

**মনে রাখো:**
- `[]` → শুধু প্রথমবার চলে (component mount হলে)
- `[tasks]` → `tasks` বদলালে চলে
- `[isOpen]` → `isOpen` বদলালে চলে
- Return করা function হলো "cleanup" — component মুছে গেলে চলে

---

## ৭. LocalStorage কীভাবে কাজ করে

**ফাইল:** `src/utils/storage.js`

LocalStorage হলো ব্রাউজারের নিজস্ব ছোট ডেটাবেস। এখানে key-value আকারে ডেটা রাখা যায়।

```js
const STORAGE_KEY = "taskflow_tasks";

// পড়া (Read)
export const loadTasks = () => {
  const raw = localStorage.getItem(STORAGE_KEY); // string পাবে
  if (raw === null) return null; // কিছু নেই
  return JSON.parse(raw); // string → array
};

// লেখা (Write)
export const saveTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); // array → string
};
```

**কেন `JSON.stringify()` এবং `JSON.parse()` দরকার:**
- LocalStorage শুধু **string** রাখতে পারে।
- আমাদের `tasks` একটি **array of objects**।
- `JSON.stringify()` → array কে string-এ রূপান্তর করে।
- `JSON.parse()` → string কে আবার array-এ রূপান্তর করে।

**বাস্তব উদাহরণ:** ধরো তুমি একটি চিঠিতে পুরো ডায়েরি পাঠাচ্ছ (stringify)। প্রাপক সেটি পড়ে আবার ডায়েরিতে রূপান্তর করে (parse)।

**কখন data লোড হয়:**
```
ব্রাউজার → main.jsx → App.jsx → useState(() => loadTasks()) → tasks
```

**কখন data সেভ হয়:**
```
setTasks() → useEffect → saveTasks() → localStorage
```

---

## ৮. নতুন টাস্ক কীভাবে যোগ হয়

**ফাইল:** `src/pages/AddTask.jsx`, `src/components/tasks/TaskForm.jsx`, `src/App.jsx`
**ফাংশন:** `addTask`, `handleSubmit`

**ধাপ ১ — User ফর্ম পূরণ করে** (`TaskForm.jsx`):
```jsx
// প্রতিটি কীস্ট্রোকে state আপডেট হয়
const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({ ...prev, [name]: value }));
};
```

**ধাপ ২ — Submit বাটনে ক্লিক** (`TaskForm.jsx`):
```jsx
const handleSubmit = (e) => {
  e.preventDefault(); // পেজ reload বন্ধ করো
  const errors = validate(); // ভ্যালিডেশন চেক
  if (errors আছে) { setErrors(errors); return; }
  onSubmit(formData); // AddTask.jsx-এর handleSubmit ডাকো
};
```

**ধাপ ৩ — নতুন task object তৈরি** (`AddTask.jsx`):
```jsx
const handleSubmit = (formData) => {
  const newTask = {
    ...formData,        // form থেকে আসা data (title, category, etc.)
    id: generateId(),   // unique ID তৈরি
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  onAdd(newTask); // App.jsx-এর addTask ডাকো
  toast.success("Task added!"); // notification
  navigate("/tasks"); // /tasks পেজে যাও
};
```

**ধাপ ৪ — State আপডেট** (`App.jsx`):
```jsx
const addTask = (newTask) => {
  setTasks((prev) => [newTask, ...prev]); // নতুন task আগে যোগ করো
};
// → useEffect চলে → localStorage-এ সেভ হয় → UI রি-রেন্ডার হয়
```

**কোন state বদলায়:** `tasks` array (App.jsx-এ)
**UI কেন রি-রেন্ডার হয়:** `setTasks()` ডাকা হয়েছে

---

## ৯. টাস্ক কীভাবে মুছে ফেলা হয়

**ফাইল:** `src/pages/Tasks.jsx`, `src/components/tasks/DeleteTaskModal.jsx`, `src/App.jsx`
**ফাংশন:** `handleDeleteClick`, `handleDeleteConfirm`, `deleteTask`

**ধাপে ধাপে:**

```
১. TaskCard-এ Delete বাটনে ক্লিক
      ↓
২. Tasks.jsx-এ handleDeleteClick(task) চলে
   setTaskToDelete(task) → modal খোলে (isOpen = true)
      ↓
৩. User modal-এ "Delete Task" বাটনে ক্লিক করে
      ↓
৪. handleDeleteConfirm() চলে:
   onDelete(taskToDelete.id) → App.jsx-এর deleteTask() ডাকা হয়
   toast.success() → notification দেখায়
   setTaskToDelete(null) → modal বন্ধ হয়
      ↓
৫. App.jsx-এ deleteTask(id):
   setTasks(prev => prev.filter(t => t.id !== id))
   // filter() — id match না করলে রাখো, match করলে বাদ দাও
      ↓
৬. useEffect চলে → localStorage থেকেও মুছে যায়
```

**কোন state বদলায়:** `tasks` (App.jsx), `taskToDelete` (Tasks.jsx)
**UI কেন রি-রেন্ডার হয়:** `setTasks()` এবং `setTaskToDelete()` ডাকা হয়েছে

---

## ১০. টাস্ক কীভাবে সম্পাদনা করা হয়

**ফাইল:** `src/pages/EditTask.jsx`, `src/components/tasks/TaskForm.jsx`, `src/App.jsx`
**ফাংশন:** `handleSubmit`, `updateTask`

```
১. User "/tasks/edit/abc123" URL-এ যায়
      ↓
২. EditTask.jsx লোড হয়:
   const { id } = useParams(); // URL থেকে id নেওয়া
   const task = tasks.find(t => t.id === id); // task খোঁজা
      ↓
৩. TaskForm-এ initialData={task} দেওয়া হয়:
   const [formData, setFormData] = useState({ ...DEFAULT_FORM, ...initialData });
   // ফর্ম pre-fill হয় পুরনো ডেটা দিয়ে
      ↓
৪. User পরিবর্তন করে Save বাটনে ক্লিক করে
      ↓
৫. EditTask.jsx-এ handleSubmit(formData):
   const updatedTask = { ...task, ...formData, updatedAt: new Date().toISOString() };
   onUpdate(updatedTask); // App.jsx-এর updateTask() ডাকা হয়
   toast.success("Updated!"); navigate(`/tasks/${task.id}`);
      ↓
৬. App.jsx-এ updateTask(updatedTask):
   setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
   // map() — id match করলে নতুন task রাখো, না হলে পুরনো রাখো
```

**কোন state বদলায়:** `tasks` (App.jsx), `formData` (TaskForm.jsx)

---

## ১১. টাস্কের স্ট্যাটাস কীভাবে আপডেট হয়

**ফাইল:** `src/pages/TaskDetails.jsx`, `src/App.jsx`

```jsx
// TaskDetails.jsx
const handleStatusChange = (newStatus) => {
  onUpdate({
    ...task,              // পুরনো সব data রাখো
    status: newStatus,    // শুধু status বদলাও
    updatedAt: new Date().toISOString(),
  });
  toast.success(`Status changed to "${getStatusLabel(newStatus)}".`);
};
```

এটি আসলে **edit task-এরই একটি সংক্ষিপ্ত রূপ** — শুধু status field বদলে `updateTask()` ডাকা হয়।

`Tasks.jsx`-এ "Done" বাটনেও একই কাজ:
```jsx
const handleMarkComplete = (id) => {
  const task = tasks.find(t => t.id === id);
  onUpdate({ ...task, status: "completed", updatedAt: new Date().toISOString() });
};
```

---

## ১২. Search কীভাবে কাজ করে

**ফাইল:** `src/pages/Tasks.jsx`, `src/components/tasks/TaskFilters.jsx`

**ধাপ ১ — User টাইপ করে:**
```jsx
// TaskFilters.jsx
<input
  value={filters.search}
  onChange={(e) => onFilterChange("search", e.target.value)}
/>
```

**ধাপ ২ — filters state আপডেট:**
```jsx
// Tasks.jsx
const handleFilterChange = (key, value) => {
  setFilters((prev) => ({ ...prev, [key]: value }));
};
```

**ধাপ ৩ — filteredTasks পুনরায় গণনা (render-এ):**
```jsx
const filteredTasks = tasks.filter((task) => {
  if (filters.search) {
    const q = filters.search.toLowerCase();
    const matchesTitle = task.title.toLowerCase().includes(q);
    const matchesDesc = task.description.toLowerCase().includes(q);
    if (!matchesTitle && !matchesDesc) return false;
  }
  return true;
});
```

**কীভাবে কাজ করে:**
- `includes()` চেক করে search text টি title বা description-এ আছে কিনা।
- State বদলালে React পুরো component রি-রেন্ডার করে, তখন `filteredTasks` নতুনভাবে গণনা হয়।
- কোনো আলাদা "search function" নেই — render করার সময়ই হিসাব হয়।

**UI কেন রি-রেন্ডার হয়:** `setFilters()` ডাকা হয়েছে

---

## ১৩. Filter কীভাবে কাজ করে

**ফাইল:** `src/pages/Tasks.jsx`

```jsx
const filteredTasks = tasks
  .filter((task) => {
    // Search (উপরে দেখানো হয়েছে)

    // Status filter
    if (filters.status && task.status !== filters.status) return false;

    // Priority filter
    if (filters.priority && task.priority !== filters.priority) return false;

    // Category filter
    if (filters.category && task.category !== filters.category) return false;

    return true; // সব চেক পার হলে এই task রাখো
  })
```

**`filter()` কীভাবে কাজ করে:**
- প্রতিটি task-এর জন্য callback function চলে।
- `return true` মানে: এই task রাখো।
- `return false` মানে: এই task বাদ দাও।
- শেষে matching task-গুলো নিয়ে নতুন array তৈরি হয়।

**বাস্তব উদাহরণ:** ধরো তোমার কাছে ১০০টি কার্ড আছে। Filter হলো বাছাই প্রক্রিয়া — শুধু নির্দিষ্ট রঙের কার্ড রাখো, বাকিগুলো ফেলে দাও।

---

## ১৪. Sort কীভাবে কাজ করে

**ফাইল:** `src/pages/Tasks.jsx`

```jsx
const filteredTasks = tasks
  .filter(...)
  .sort((a, b) => {
    if (filters.sortBy === "newest")
      return new Date(b.createdAt) - new Date(a.createdAt);
      // b - a = নতুন আগে (descending)

    if (filters.sortBy === "oldest")
      return new Date(a.createdAt) - new Date(b.createdAt);
      // a - b = পুরনো আগে (ascending)

    if (filters.sortBy === "dueDate")
      return new Date(a.dueDate) - new Date(b.dueDate);
      // কাছের deadline আগে
  });
```

**`sort()` কীভাবে কাজ করে:**
- দুটো element `a` এবং `b` নিয়ে তুলনা করে।
- Negative number → `a` আগে আসবে।
- Positive number → `b` আগে আসবে।
- Zero → order পরিবর্তন নেই।

**বাস্তব উদাহরণ:** `sort()` হলো ক্লাসে roll call — কে কার আগে দাঁড়াবে সেটা নিয়মানুযায়ী ঠিক হয়।

---

## ১৫. Props প্যারেন্ট থেকে চাইল্ডে কীভাবে যায়

**ফাইল:** `src/App.jsx` → `src/pages/Tasks.jsx` → `src/components/tasks/TaskList.jsx` → `src/components/tasks/TaskCard.jsx`

```
App.jsx (tasks ধরে রাখে)
  ↓ tasks, onDelete, onUpdate props পাঠায়
Tasks.jsx
  ↓ tasks, onDelete, onMarkComplete props পাঠায়
TaskList.jsx
  ↓ task, onDelete, onMarkComplete props পাঠায়
TaskCard.jsx (শুধু দেখায়)
```

**কোড উদাহরণ:**

```jsx
// App.jsx — data আছে এখানে
<Tasks tasks={tasks} onDelete={deleteTask} onUpdate={updateTask} />

// Tasks.jsx — data পেয়ে নিচে পাঠায়
const Tasks = ({ tasks, onDelete, onUpdate }) => {
  <TaskList tasks={filteredTasks} onDelete={handleDeleteClick} onMarkComplete={handleMarkComplete} />
};

// TaskList.jsx
const TaskList = ({ tasks, onDelete, onMarkComplete }) => {
  tasks.map(task => <TaskCard task={task} onDelete={onDelete} onMarkComplete={onMarkComplete} />)
};

// TaskCard.jsx — শুধু দেখায় এবং event ডাকে
const TaskCard = ({ task, onDelete, onMarkComplete }) => {
  <button onClick={() => onDelete(task)}>Delete</button>
};
```

**বাস্তব উদাহরণ:** Props হলো পানির পাইপ। মূল পানির উৎস (App.jsx) থেকে পাইপের মাধ্যমে প্রতিটি ঘরে (component) পানি পৌঁছায়।

---

## ১৬. Event Handler ফাংশন কীভাবে কাজ করে

**ফাইল:** `src/components/tasks/TaskForm.jsx`

Event handler হলো সেই ফাংশন যা ব্যবহারকারীর কোনো action (click, type, submit) এ চলে।

```jsx
// Input-এ টাইপ করলে
const handleChange = (e) => {
  // e = event object (ব্রাউজার পাঠায়)
  // e.target = যে input-এ টাইপ হলো
  // e.target.name = input-এর name attribute
  // e.target.value = টাইপ করা মান
  const { name, value } = e.target;
  setFormData((prev) => ({ ...prev, [name]: value }));
};

// Form submit করলে
const handleSubmit = (e) => {
  e.preventDefault(); // ব্রাউজারের default behavior (page reload) বন্ধ করো
  // validation, then submit
};

// Button click করলে
const handleDeleteClick = (task) => {
  setTaskToDelete(task); // modal খোলো
};
```

**Event-এর ধরন:**
- `onClick` — button/link ক্লিক করলে
- `onChange` — input/select মান বদলালে
- `onSubmit` — form submit করলে

---

## ১৭. Array Methods — map, filter, find, reduce, sort

**ফাইল:** `src/pages/Tasks.jsx`, `src/pages/Dashboard.jsx`, `src/App.jsx`

### `map()` — প্রতিটি element রূপান্তর করে নতুন array তৈরি করে

```jsx
// TaskList.jsx — প্রতিটি task-এর জন্য একটি card তৈরি করে
tasks.map((task) => <TaskCard key={task.id} task={task} />)

// App.jsx — একটি task update করে বাকিগুলো অপরিবর্তিত রাখে
setTasks(prev => prev.map(t => t.id === updated.id ? updated : t))
```

### `filter()` — শর্ত অনুযায়ী element বাছাই করে

```jsx
// Dashboard.jsx — শুধু completed tasks count করে
const completedCount = tasks.filter(t => t.status === "completed").length;

// App.jsx — delete: এই id বাদে বাকি সব রাখো
setTasks(prev => prev.filter(t => t.id !== id))

// Tasks.jsx — search, status, priority filter
tasks.filter(task => task.priority === "high")
```

### `find()` — প্রথম matching element খোঁজে

```jsx
// EditTask.jsx — URL-এর id দিয়ে task খোঁজা
const task = tasks.find(t => t.id === id);

// Tasks.jsx — mark complete করার সময়
const task = tasks.find(t => t.id === id);
```

### `reduce()` — একটি array থেকে একটি মান তৈরি করে

```jsx
// Dashboard.jsx-এ সরাসরি ব্যবহার নেই, কিন্তু এভাবে করা যেত:
const totalCount = tasks.reduce((count, _task) => count + 1, 0);
// এর বদলে আমরা সহজে tasks.length ব্যবহার করেছি
```

### `sort()` — array সাজায়

```jsx
// Dashboard.jsx — নতুন tasks আগে দেখাতে
const recentTasks = [...tasks]
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  .slice(0, 5);

// Tasks.jsx — sortBy filter অনুযায়ী
tasks.sort((a, b) => {
  if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
  if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
});
```

**গুরুত্বপূর্ণ:** `sort()` মূল array পরিবর্তন করে, তাই `[...tasks]` দিয়ে কপি করে sort করা উচিত।

---

## ১৮. Add Task বাটনে ক্লিক করার পর ধাপে ধাপে কী হয়

```
ধাপ ১: User "/tasks/add" URL-এ যায় (NavLink বা Link ক্লিক করে)
   ↓
ধাপ ২: React Router AddTask.jsx কম্পোনেন্ট দেখায়
   ↓
ধাপ ৩: TaskForm.jsx রেন্ডার হয় (initialData = undefined, isEditing = false)
   formData = { title: "", description: "", category: "Work", ... }
   ↓
ধাপ ৪: User প্রতিটি field পূরণ করে
   প্রতি keystroke-এ: handleChange() → setFormData() → state আপডেট → re-render
   ↓
ধাপ ৫: User "Add Task" বাটনে ক্লিক করে
   handleSubmit(e) চলে:
   → e.preventDefault() (page reload বন্ধ)
   → validate() → error আছে? → setErrors() → return (submit বন্ধ)
   → error নেই? → onSubmit(formData) ডাকা হয়
   ↓
ধাপ ৬: AddTask.jsx-এর handleSubmit(formData) চলে:
   → generateId() দিয়ে নতুন id তৈরি
   → newTask object তৈরি
   → onAdd(newTask) → App.jsx-এর addTask() ডাকা হয়
   ↓
ধাপ ৭: App.jsx-এ addTask(newTask):
   → setTasks(prev => [newTask, ...prev])
   → tasks state আপডেট হয়
   ↓
ধাপ ৮: useEffect চলে:
   → saveTasks(tasks) → localStorage-এ সেভ হয়
   ↓
ধাপ ৯: toast.success("Task added!") দেখায়
   ↓
ধাপ ১০: navigate("/tasks") → Tasks page-এ redirect হয়
   → নতুন task list-এ দেখা যায়
```

---

## ১৯. Delete বাটনে ক্লিক করার পর ধাপে ধাপে কী হয়

```
ধাপ ১: TaskCard-এ "Delete" বাটনে ক্লিক
   onClick={() => onDelete(task)}
   ↓
ধাপ ২: Tasks.jsx-এর handleDeleteClick(task) চলে:
   setTaskToDelete(task)
   → taskToDelete state এ task object সেট হয়
   ↓
ধাপ ৩: UI রি-রেন্ডার হয়
   DeleteTaskModal দেখা যায় (isOpen = taskToDelete !== null = true)
   ↓
ধাপ ৪a: User "Cancel" ক্লিক করে:
   setTaskToDelete(null) → modal বন্ধ হয় → শেষ
   
ধাপ ৪b: User "Delete Task" ক্লিক করে:
   handleDeleteConfirm() চলে
   ↓
ধাপ ৫: onDelete(taskToDelete.id) → App.jsx-এর deleteTask(id) ডাকা হয়
   ↓
ধাপ ৬: App.jsx-এ deleteTask(id):
   setTasks(prev => prev.filter(t => t.id !== id))
   → tasks array থেকে এই task বাদ পড়ে
   ↓
ধাপ ৭: useEffect চলে:
   saveTasks(tasks) → localStorage থেকেও মুছে যায়
   ↓
ধাপ ৮: toast.success("Task deleted.") দেখায়
   setTaskToDelete(null) → modal বন্ধ হয়
   ↓
ধাপ ৯: UI রি-রেন্ডার হয়
   Task list থেকে ওই task আর দেখা যায় না
```

---

## ২০. কোন ফাইলগুলো আগে পড়া উচিত

**নতুনদের জন্য সাজেস্টেড পড়ার ক্রম:**

### স্তর ১ — বুঝতে সহজ (শুরু এখানে):
1. `src/main.jsx` — প্রজেক্ট কীভাবে শুরু হয়
2. `src/utils/storage.js` — localStorage কীভাবে কাজ করে
3. `src/data/demoTasks.js` — task data কেমন দেখতে
4. `src/utils/taskHelpers.js` — helper functions

### স্তর ২ — State এবং Props:
5. `src/App.jsx` — সব state এখানে, routes এখানে
6. `src/components/ui/Button.jsx` — সহজ reusable component
7. `src/components/ui/Input.jsx` — props এবং event handler দেখো

### স্তর ৩ — Page Logic:
8. `src/pages/Dashboard.jsx` — filter(), map(), reduce() দেখো
9. `src/pages/AddTask.jsx` — navigate() এবং onAdd prop
10. `src/components/tasks/TaskForm.jsx` — form state, validation, handleChange

### স্তর ৪ — Complex Logic:
11. `src/pages/Tasks.jsx` — filter + sort + state management
12. `src/pages/EditTask.jsx` — useParams(), find(), pre-fill form
13. `src/pages/TaskDetails.jsx` — useParams(), status change, delete modal
14. `src/components/layout/DashboardLayout.jsx` — Outlet বোঝো

### স্তর ৫ — Layout Components:
15. `src/components/layout/Sidebar.jsx` — NavLink active state
16. `src/components/layout/MobileSidebar.jsx` — mobile UX
17. `src/components/layout/Navbar.jsx` — useLocation()

---

## সংক্ষিপ্ত সারাংশ

| কনসেপ্ট | কোথায় আছে | কী করে |
|---------|-----------|--------|
| `useState` | App.jsx, Tasks.jsx, TaskForm.jsx | ডেটা মনে রাখে |
| `useEffect` | App.jsx, Modal.jsx | side effect চালায় |
| `props` | সব component-এ | parent → child ডেটা পাঠায় |
| `LocalStorage` | storage.js | ব্রাউজারে ডেটা সংরক্ষণ |
| `React Router` | App.jsx | URL অনুযায়ী page দেখায় |
| `map()` | TaskList.jsx, Dashboard.jsx | array থেকে UI তৈরি করে |
| `filter()` | Tasks.jsx, Dashboard.jsx | নির্দিষ্ট task বাছাই করে |
| `find()` | EditTask.jsx, TaskDetails.jsx | একটি task খোঁজে |
| `sort()` | Tasks.jsx, Dashboard.jsx | task list সাজায় |
| Event handlers | TaskCard.jsx, TaskForm.jsx | user action handle করে |

---

*এই গাইডটি TaskFlow প্রজেক্টের সাথে রেখে পড়লে React অনেক সহজ মনে হবে। কোনো সেকশন বুঝতে না পারলে সরাসরি সেই ফাইলটি খুলে কোড দেখো।*

---

## ২১. Reminder এবং Browser Notification কীভাবে কাজ করে

TaskFlow-এ একটি স্মার্ট reminder system আছে যা তোমাকে task-এর সময় হলে জানিয়ে দেয়।

### ২১.১ Reminder ডেটা কোথায় থাকে

প্রতিটি task-এ একটি optional `reminderDateTime` field আছে:

```js
{
  id: "abc123",
  title: "Meeting with client",
  dueDate: "2026-07-01",
  reminderDateTime: "2026-06-30T14:00", // YYYY-MM-DDTHH:MM ফরম্যাট
  status: "pending",
}
```

এটি `demoTasks.js`-এ সরাসরি দেখা যায় এবং `localStorage`-এ অন্য সব field-এর সাথেই save হয় — আলাদা কিছু করতে হয় না।

### ২১.২ Custom Hook: `useReminderChecker`

`src/hooks/useReminderChecker.js` ফাইলটিতে একটি custom hook আছে। Custom hook মানে এমন একটি function যার নাম `use` দিয়ে শুরু এবং যার ভেতরে React-এর built-in hook (যেমন `useEffect`) ব্যবহার করা হয়।

```js
export const useReminderChecker = (tasks) => {
  useEffect(() => {
    const checkReminders = () => { /* ... */ };

    checkReminders();               // App খুলতেই একবার চলে
    const interval = setInterval(checkReminders, 30_000); // প্রতি ৩০ সেকেন্ডে চলে
    return () => clearInterval(interval); // cleanup
  }, [tasks]);
};
```

`App.jsx`-এ এটি শুধু এক লাইনে ব্যবহার হয়:

```js
useReminderChecker(tasks);
```

### ২১.৩ Notification দেওয়ার Logic

Hook-এর ভেতরে `checkReminders()` function প্রতিটি task দেখে এবং সিদ্ধান্ত নেয়:

```
task.reminderDateTime আছে?   ─→ না  ─→ skip
       ↓ হ্যাঁ
task completed?               ─→ হ্যাঁ ─→ skip
       ↓ না
আগে দেখানো হয়েছে?           ─→ হ্যাঁ ─→ skip (notifiedIds দেখে)
       ↓ না
reminderDateTime এসে গেছে?   ─→ না  ─→ skip
       ↓ হ্যাঁ
LocalStorage-এ mark করো (notifiedIds)
২ মিনিটের বেশি আগে হয়েছিল?  ─→ হ্যাঁ ─→ "Missed" হিসেবে দেখাও, toast নয়
       ↓ না
Toast notification দেখাও (React Toastify)
Browser permission granted?   ─→ হ্যাঁ ─→ Browser notification-ও দেখাও
```

### ২১.৪ Duplicate দেখানো বন্ধ করা

একই reminder বারবার দেখানো বন্ধ করতে `src/utils/reminderStorage.js` ব্যবহার হয়। এটি `localStorage`-এর `"taskflow_notified_reminders"` key-তে একটি array save করে।

প্রতিটি key-এর format: `"taskId|reminderDateTime"` — যেমন `"abc123|2026-06-30T14:00"`।

যদি কেউ reminder time edit করে নতুন সময় দেয়, তাহলে key পরিবর্তন হয়ে যায় — ফলে নতুন reminder আবার fire করে। এটি ইচ্ছাকৃত।

### ২১.৫ Browser Notification API

React Toastify ছাড়াও browser-এর built-in notification system ব্যবহার করা হয়:

```js
// Permission আছে কিনা চেক করো
if (typeof Notification !== "undefined" && Notification.permission === "granted") {
  new Notification("TaskFlow Reminder", {
    body: task.title,
  });
}
```

**Settings** পেজে "Enable" button দিয়ে permission নেওয়া হয়:

```js
const result = await Notification.requestPermission();
// result হবে "granted", "denied", বা "default"
```

`typeof Notification !== "undefined"` চেক করা হয় কারণ পুরনো browser-এ এই API নাও থাকতে পারে।

### ২১.৬ গুরুত্বপূর্ণ সীমাবদ্ধতা

**এই system শুধু app খোলা থাকলেই কাজ করে।** App বন্ধ থাকলে `setInterval` চলে না, তাই reminder fire হয় না। এটি ইচ্ছাকৃত — কোনো backend, Firebase, বা Service Worker ছাড়া background notification সম্ভব নয়।

App পরে খুললে ২ মিনিটের বেশি পুরনো reminder গুলো "Missed" হিসেবে দেখায় — notification দেয় না। এটি অনেকগুলো পুরনো notification একসাথে দেখানো এড়াতে করা হয়েছে।

### ২১.৭ কী কী নতুন শিখলে

| কনসেপ্ট | কোথায় |
|---------|--------|
| Custom Hook | `src/hooks/useReminderChecker.js` |
| `setInterval` + cleanup | `useReminderChecker.js`-এ `useEffect` return |
| Browser Notification API | `useReminderChecker.js` |
| `datetime-local` input | `TaskForm.jsx` |
| Conditional badge (Missed/Upcoming) | `TaskCard.jsx`, `TaskDetails.jsx` |
| `localStorage`-এ set save করা | `reminderStorage.js` |

---

## ২২. Notification Sound কীভাবে কাজ করে

### ২২.১ Sound File

`public/sounds/notification.mp3` হল একটি ছোট (0.35 সেকেন্ড) দুই-নোটের chime sound। `public/` ফোল্ডারে থাকা সব file Vite সরাসরি `/sounds/notification.mp3` URL হিসেবে serve করে — এটি import করতে হয় না।

চাইলে নিজের পছন্দের MP3 দিয়ে এই file টি replace করা যাবে।

### ২২.২ Sound Utility: `notificationSound.js`

```js
// Module load হওয়ার সময়ই audio object তৈরি হয়
const notifAudio = new Audio("/sounds/notification.mp3");
notifAudio.volume = 0.4;  // 40% volume — subtle

export const playNotificationSound = () => {
  if (!loadSoundEnabled()) return; // Preference check
  notifAudio.currentTime = 0;     // Rewind to start
  notifAudio.play().catch(() => {
    playFallbackBeep(); // Use Web Audio API if file fails
  });
};
```

`notifAudio.currentTime = 0` reset করা হয় যাতে যদি আগে play হয়ে থাকে, তবে আবার শুরু থেকে বাজে।

### ২২.৩ Web Audio API Fallback

Browser কখনো কখনো `audio.play()` block করে, বিশেষত যদি file সঠিকভাবে load না হয়। সেক্ষেত্রে `playFallbackBeep()` চলে যা JavaScript দিয়ে সরাসরি sound তৈরি করে:

```js
const ctx = new AudioContext();
const osc = ctx.createOscillator(); // tone generator
const gain = ctx.createGain();       // volume controller
osc.connect(gain);
gain.connect(ctx.destination);       // speaker-এ পাঠায়
osc.frequency.setValueAtTime(880, ctx.currentTime); // A5 note
osc.start();
osc.stop(ctx.currentTime + 0.19);
```

এই API browser-এ audio hardware-এ সরাসরি access দেয়। Library বা file ছাড়াই sound generate করা যায়।

### ২২.৪ User Interaction এবং Autoplay Policy

**গুরুত্বপূর্ণ সীমাবদ্ধতা:** সব আধুনিক browser একটি autoplay policy অনুসরণ করে — user যদি page-এ কোনো click বা keyboard event না করে, browser `audio.play()` block করে।

TaskFlow-এ এটি সমস্যা নয় কারণ reminder তখনই fire হয় যখন user app open রেখে ব্যবহার করছে। App open করা এবং navigate করাই যথেষ্ট interaction।

**তবে:** যদি page load হওয়ার সাথে সাথে (0 সেকেন্ডের মধ্যে) reminder fire করে এবং user কোনো click না করে থাকেন — Web Audio API fallback চলে, যেটা `AudioContext.resume()` call করে নিজেই handle করে।

### ২২.৫ Sound Preference Storage

Sound on/off preference `localStorage`-এ save হয় (`"taskflow_sound_enabled"` key-তে)। এটি `soundStorage.js`-এ আছে:

```js
// Default: enabled (true)
export const loadSoundEnabled = () => {
  const raw = localStorage.getItem("taskflow_sound_enabled");
  return raw === null ? true : JSON.parse(raw) === true;
};
```

### ২২.৬ Test Sound Button

Settings-এর "Play" button সরাসরি `testSound()` call করে, যা preference check বাদ দিয়ে সবসময় sound বাজায়। এটি disable করা থাকলেও test করা যায়।

### ২২.৭ যখন Sound কাজ করবে না

* Browser বা App **বন্ধ** থাকলে কোনো sound বাজবে না — এটি এই simple React implementation-এর limitation। Background audio-র জন্য Service Worker ও Web Push API দরকার (এই project-এ নেই)।
* User device-এর volume mute থাকলে।
* কিছু browser (বিশেষত mobile) সবসময় autoplay block করে।

| পরিস্থিতি | কি হবে |
|-----------|--------|
| App open, user interaction হয়েছে | ✅ Sound বাজবে |
| App open, reminder-এর ঠিক সময়ে | ✅ Sound বাজবে |
| App বন্ধ | ❌ Sound বাজবে না |
| Browser muted | ❌ Sound শোনা যাবে না |
| File load failed | ✅ Web Audio API fallback চলবে |

---

## ২৩. Dashboard Card Navigation এবং Filtered Pages

### ২৩.১ StatCard কে Clickable করা

`StatCard.jsx`-এ একটি optional `to` prop যোগ করা হয়েছে। যখন `to` দেওয়া হয়, card টি `<div>` এর বদলে React Router-এর `<Link>` হিসেবে render হয়:

```jsx
const Wrapper = to ? Link : "div";

return (
  <Wrapper {...(to ? { to } : {})} className="...">
    {/* card content */}
    {to && <ArrowRight />}  {/* শুধু clickable card-এ দেখায় */}
  </Wrapper>
);
```

`{...(to ? { to } : {})}` — এই pattern টি শিখো। এটি conditional prop spreading:
- যদি `to` থাকে → `{ to: "/tasks/completed" }` spread করো
- না থাকলে → `{}` spread করো (কিছুই add হয় না)

এভাবে একই component দুইটি ভিন্ন HTML element (div / a) হতে পারে।

### ২৩.২ Dashboard stats-এ `to` path যোগ করা

`Dashboard.jsx`-এ প্রতিটি stat object-এ একটি `to` field যোগ হয়েছে:

```js
const stats = [
  { title: "Total Tasks", value: totalCount, to: "/tasks", ... },
  { title: "Completed",   value: completedCount, to: "/tasks/completed", ... },
  // ...
];
```

`<StatCard key={stat.title} {...stat} />` দিয়ে প্রতিটি card-এ `to` prop পাঠানো হয়। `{...stat}` মানে object-এর সব property একসাথে props হিসেবে পাঠানো।

### ২৩.৩ FilteredTasksPage — Reusable Page Pattern

4টি আলাদা page না বানিয়ে একটি **reusable** page component বানানো হয়েছে:

```jsx
// App.jsx-এ Completed route:
<Route
  path="/tasks/completed"
  element={
    <FilteredTasksPage
      title="Completed Tasks"
      filterFn={(t) => t.status === "completed"}
      emptyTitle="No completed tasks yet"
      tasks={tasks}
      onDelete={deleteTask}
      onUpdate={updateTask}
    />
  }
/>

// App.jsx-এ High Priority route:
<Route
  path="/tasks/high-priority"
  element={
    <FilteredTasksPage
      title="High Priority"
      filterFn={(t) => t.priority === "high"}
      emptyTitle="No high-priority tasks"
      tasks={tasks}
      // ...
    />
  }
/>
```

একই component, ভিন্ন `filterFn` → ভিন্ন result। এটি **prop দিয়ে behavior পরিবর্তন** করার একটি classic React pattern।

### ২৩.৪ FilteredTasksPage-এর ভেতরে কী হয়

```jsx
// Step 1: Page-level filter apply করো
const baseTasks = tasks.filter(filterFn);  // e.g., শুধু completed tasks

// Step 2: Search + sort layer করো baseTasks-এর উপর
const displayedTasks = baseTasks
  .filter((task) => task.title.toLowerCase().includes(search.toLowerCase()))
  .sort((a, b) => { /* sortBy অনুযায়ী */ });
```

এই two-step filtering pattern টি শেখার মতো:
1. `filterFn` → "কোন tasks এই page-এ দেখাবে" (fixed)
2. `.filter(search)` → "user যা search করেছে তা apply করো" (dynamic)

### ২৩.৫ Route Order — Static Routes আগে রাখো

React Router v6-এ static route সবসময় dynamic route-এর চেয়ে বেশি নির্দিষ্ট (specific):

```
/tasks/completed   ← static (এটি প্রথমে match হয়) ✅
/tasks/:id         ← dynamic (:id যেকোনো string match করে)
```

তাই `/tasks/completed` URL visit করলে `:id = "completed"` হবে না — সঠিক Completed page দেখাবে। Routes-এর ক্রম ঠিক রাখা জরুরি।

### ২৩.৬ Back Button এবং Browser History

React Router-এর `<Link to="/">` ব্যবহার করে "Back to Dashboard" করা হয়েছে। এটি browser-এর history stack-এ entry রাখে, তাই:
- Browser-এর Back button → আগের page-এ যাবে ✅
- Browser-এর Forward button → filter page-এ ফিরে আসবে ✅

| Concept | কোথায় |
|---------|--------|
| Conditional rendering as Link/div | `StatCard.jsx` |
| Props দিয়ে filter function পাঠানো | `App.jsx` → `FilteredTasksPage.jsx` |
| Two-step filtering | `FilteredTasksPage.jsx` |
| Static route ordering | `App.jsx` routes array |
| Spread operator for props | `Dashboard.jsx` stats.map() |
