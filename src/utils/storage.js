import { STATUS, STATUS_LIST, STORAGE_KEY } from '../constants/taskConstants'
import { isValidISODate, todayISO } from './date'

const shiftDays = (days) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  const offsetMs = date.getTimezoneOffset() * 60 * 1000
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 10)
}

const seedTasks = () => [
  {
    id: 'seed-1',
    title: 'Prepare sprint demo',
    description: 'Walk through the dashboard flows with the team.',
    status: STATUS.IN_PROGRESS,
    dueDate: shiftDays(2),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'seed-2',
    title: 'Review pull requests',
    description: 'Two PRs are waiting on the validation refactor.',
    status: STATUS.PENDING,
    dueDate: shiftDays(-1),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'seed-3',
    title: 'Update onboarding docs',
    description: 'Document the local storage persistence layer.',
    status: STATUS.COMPLETED,
    dueDate: todayISO(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

/** Drops anything that does not match the task shape, so bad storage can't crash the UI. */
const isValidTask = (task) =>
  task &&
  typeof task.id === 'string' &&
  typeof task.title === 'string' &&
  STATUS_LIST.includes(task.status) &&
  isValidISODate(task.dueDate)

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return seedTasks()
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isValidTask)
  } catch (error) {
    console.error('Could not read tasks from local storage.', error)
    return []
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.error('Could not save tasks to local storage.', error)
  }
}
