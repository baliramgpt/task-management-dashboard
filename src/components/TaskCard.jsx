import { Button } from './Button'
import { STATUS, STATUS_LIST } from '../constants/taskConstants'
import { daysFromToday, dueDateLabel, formatDate } from '../utils/date'
import styles from './TaskCard.module.css'

const badgeStyle = {
  [STATUS.PENDING]: styles.pending,
  [STATUS.IN_PROGRESS]: styles.inProgress,
  [STATUS.COMPLETED]: styles.completed,
}

export function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const overdue = task.status !== STATUS.COMPLETED && daysFromToday(task.dueDate) < 0

  return (
    <article className={`${styles.card} ${overdue ? styles.overdue : ''}`}>
      <header className={styles.header}>
        <h3 title={task.title}>{task.title}</h3>
        <span className={`${styles.badge} ${badgeStyle[task.status]}`}>{task.status}</span>
      </header>

      {task.description && <p className={styles.description}>{task.description}</p>}

      <p className={styles.meta}>
        <span>Due {formatDate(task.dueDate)}</span>
        {task.status !== STATUS.COMPLETED && (
          <span className={overdue ? styles.dueWarning : undefined}>
            {dueDateLabel(task.dueDate)}
          </span>
        )}
      </p>

      <footer className={styles.footer}>
        <label>
          <span className={styles.visuallyHidden}>Status for {task.title}</span>
          <select
            value={task.status}
            onChange={(event) => onStatusChange(task.id, event.target.value)}
          >
            {STATUS_LIST.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
        <div className={styles.actions}>
          <Button variant="ghost" onClick={() => onEdit(task)}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => onDelete(task)}>
            Delete
          </Button>
        </div>
      </footer>
    </article>
  )
}
