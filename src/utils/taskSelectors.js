import { SORT_ORDER, STATUS_FILTER_ALL, STATUS_LIST } from '../constants/taskConstants'

export function filterByStatus(tasks, status) {
  if (!status || status === STATUS_FILTER_ALL) return tasks
  return tasks.filter((task) => task.status === status)
}

export function sortByDueDate(tasks, order = SORT_ORDER.ASC) {
  const direction = order === SORT_ORDER.DESC ? -1 : 1
  // Copy first — Array.prototype.sort mutates, and `tasks` is state.
  return [...tasks].sort((a, b) => {
    if (a.dueDate === b.dueDate) return a.title.localeCompare(b.title)
    return a.dueDate < b.dueDate ? -direction : direction
  })
}

export function countByStatus(tasks) {
  const counts = STATUS_LIST.reduce((acc, status) => ({ ...acc, [status]: 0 }), {})
  for (const task of tasks) {
    if (counts[task.status] !== undefined) counts[task.status] += 1
  }
  return { total: tasks.length, ...counts }
}
