import { Button } from './Button'
import { SORT_ORDER, STATUS_FILTER_ALL, STATUS_LIST } from '../constants/taskConstants'
import { useTasks } from '../hooks/useTasks'
import styles from './TaskToolbar.module.css'

export function TaskToolbar({ showStatusFilter = true, onAddTask, resultCount }) {
  const { statusFilter, setStatusFilter, sortOrder, setSortOrder } = useTasks()

  return (
    <div className={styles.toolbar}>
      <div className={styles.controls}>
        {showStatusFilter && (
          <label className={styles.control}>
            <span>Filter by status</span>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value={STATUS_FILTER_ALL}>All statuses</option>
              {STATUS_LIST.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className={styles.control}>
          <span>Sort by due date</span>
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            <option value={SORT_ORDER.ASC}>Earliest first</option>
            <option value={SORT_ORDER.DESC}>Latest first</option>
          </select>
        </label>
      </div>

      <div className={styles.actions}>
        <span className={styles.count}>
          {resultCount} task{resultCount === 1 ? '' : 's'}
        </span>
        {onAddTask && (
          <Button variant="primary" onClick={onAddTask}>
            + Add task
          </Button>
        )}
      </div>
    </div>
  )
}
