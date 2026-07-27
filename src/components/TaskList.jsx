import { TaskCard } from './TaskCard'
import styles from './TaskList.module.css'

export function TaskList({ tasks, emptyMessage, onEdit, onDelete, onStatusChange }) {
  if (tasks.length === 0) {
    return <p className={styles.empty}>{emptyMessage}</p>
  }

  return (
    <div className={styles.grid}>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  )
}
