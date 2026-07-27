import { useMemo } from 'react'
import { useTasks } from './useTasks'
import { filterByStatus, sortByDueDate } from '../utils/taskSelectors'

/**
 * Filtered + sorted tasks for the current route.
 * `lockedStatus` pins the status (used by the "Completed Tasks" route),
 * otherwise the status filter from the store applies.
 */
export function useVisibleTasks(lockedStatus) {
  const { tasks, statusFilter, sortOrder } = useTasks()
  const status = lockedStatus ?? statusFilter

  return useMemo(
    () => sortByDueDate(filterByStatus(tasks, status), sortOrder),
    [tasks, status, sortOrder],
  )
}
