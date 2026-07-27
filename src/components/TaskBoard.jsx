import { useCallback, useState } from 'react'
import { ConfirmDialog } from './ConfirmDialog'
import { Modal } from './Modal'
import { TaskForm } from './TaskForm'
import { TaskList } from './TaskList'
import { TaskSummary } from './TaskSummary'
import { TaskToolbar } from './TaskToolbar'
import { useTasks } from '../hooks/useTasks'
import { useVisibleTasks } from '../hooks/useVisibleTasks'
import styles from './TaskBoard.module.css'

/**
 * Shared board used by both routes. `lockedStatus` pins the list to one status
 * (the "Completed Tasks" route) and hides the status filter.
 */
export function TaskBoard({
  title,
  description,
  lockedStatus,
  allowAdd = true,
  emptyMessage = 'No tasks match the current filters.',
}) {
  const { addTask, updateTask, deleteTask } = useTasks()
  const visibleTasks = useVisibleTasks(lockedStatus)

  const [formState, setFormState] = useState(null) // null | { task?: Task }
  const [taskPendingDelete, setTaskPendingDelete] = useState(null)

  const closeForm = useCallback(() => setFormState(null), [])
  const cancelDelete = useCallback(() => setTaskPendingDelete(null), [])

  const handleSubmit = (values) => {
    if (formState?.task) {
      updateTask(formState.task.id, values)
    } else {
      addTask(values)
    }
    closeForm()
  }

  const handleConfirmDelete = () => {
    deleteTask(taskPendingDelete?.id)
    setTaskPendingDelete(null)
  }

  return (
    <>
      <header className={styles.header}>
        <h1>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
      </header>

      <TaskSummary interactive={!lockedStatus} />

      <TaskToolbar
        showStatusFilter={!lockedStatus}
        resultCount={visibleTasks.length}
        onAddTask={allowAdd ? () => setFormState({}) : undefined}
      />

      <TaskList
        tasks={visibleTasks}
        emptyMessage={emptyMessage}
        onEdit={(task) => setFormState({ task })}
        onDelete={setTaskPendingDelete}
        onStatusChange={(id, status) => updateTask(id, { status })}
      />

      {formState && (
        <Modal title={formState.task ? 'Edit task' : 'Add task'} onClose={closeForm}>
          <TaskForm task={formState.task} onSubmit={handleSubmit} onCancel={closeForm} />
        </Modal>
      )}

      {taskPendingDelete && (
        <ConfirmDialog
          title="Delete task"
          message={`Delete "${taskPendingDelete.title}"? This cannot be undone.`}
          confirmLabel="Delete"
          onConfirm={handleConfirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </>
  )
}
