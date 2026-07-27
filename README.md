# Task Management Dashboard

React + Vite dashboard to view, add, edit, and delete tasks.

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build
```

## Features

- Tasks with `title`, `description`, `status` (Pending / In Progress / Completed) and `dueDate`.
- Add / edit via a modal form, with validation — title and due date are mandatory.
- Delete with a confirmation dialog.
- Filter by status (dropdown or by clicking a summary tile) and sort by due date (asc/desc).
- Summary tiles at the top with per-status counts.
- Inline status change directly on a task card; overdue tasks are flagged.
- Client-side routing: `/tasks` (All Tasks) and `/tasks/completed` (Completed Tasks).
- Tasks persist to local storage, seeded with sample data on first run.

## State management

Context API + `useReducer`.

- [taskReducer.js](src/context/taskReducer.js) — pure reducer for tasks, status filter and sort order.
- [TaskProvider.jsx](src/context/TaskProvider.jsx) — holds state, persists tasks on change, exposes the action creators.
- [useTasks.js](src/hooks/useTasks.js) — context accessor; throws outside the provider.
- [taskSelectors.js](src/utils/taskSelectors.js) — pure `filterByStatus` / `sortByDueDate` / `countByStatus`, memoized by [useVisibleTasks.js](src/hooks/useVisibleTasks.js).

## Structure

```
src/
  components/   Button, Modal, ConfirmDialog, TaskForm, TaskCard, TaskList,
                TaskSummary, TaskToolbar, TaskBoard (+ a .module.css each)
  constants/    status enum, sort orders, storage key, field limits
  context/      TaskContext, TaskProvider, taskReducer
  hooks/        useTasks, useVisibleTasks
  pages/        AllTasks, CompletedTasks
  styles/       dialog.module.css (shared modal-content bits)
  utils/        date, validation, storage, taskSelectors
```

## Screenshots

**All Tasks** — summary tiles, filter/sort bar, and the task grid.

![All Tasks dashboard](public/all-tasks-dashboard.png)

**Completed Tasks** — the `/tasks/completed` route, with the status filter hidden.

![Completed Tasks view](public/completed-tasks.png)

**Add / edit** — the same `TaskForm` in a modal, empty for new tasks and pre-filled for edits.

![Add task modal](public/add-task-modal.png)

![Edit task modal](public/edit-task-modal.png)