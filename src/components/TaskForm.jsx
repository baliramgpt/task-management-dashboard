import { useState } from 'react'
import { Button } from './Button'
import {
  DESCRIPTION_MAX_LENGTH,
  STATUS,
  STATUS_LIST,
  TITLE_MAX_LENGTH,
} from '../constants/taskConstants'
import { todayISO } from '../utils/date'
import { hasErrors, validateTask } from '../utils/validation'
import styles from './TaskForm.module.css'
import dialogStyles from '../styles/dialog.module.css'

const emptyTask = () => ({
  title: '',
  description: '',
  status: STATUS.PENDING,
  dueDate: todayISO(),
})

/**
 * Shared add/edit form. Pass `task` to edit, omit it to create.
 */
export function TaskForm({ task, onSubmit, onCancel }) {
  const [values, setValues] = useState(() =>
    task
      ? {
          title: task.title,
          description: task.description ?? '',
          status: task.status,
          dueDate: task.dueDate,
        }
      : emptyTask(),
  )
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const showError = (field) => (touched[field] ? errors[field] : undefined)

  const handleChange = (field) => (event) => {
    const next = { ...values, [field]: event.target.value }
    setValues(next)
    // Re-validate live once a field has been interacted with.
    if (touched[field]) setErrors(validateTask(next))
  }

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors(validateTask(values))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateTask(values)
    setErrors(nextErrors)
    setTouched({ title: true, description: true, status: true, dueDate: true })
    if (hasErrors(nextErrors)) return

    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      status: values.status,
      dueDate: values.dueDate,
    })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="title">
          Title <span aria-hidden="true">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={values.title}
          maxLength={TITLE_MAX_LENGTH}
          onChange={handleChange('title')}
          onBlur={handleBlur('title')}
          aria-invalid={Boolean(showError('title'))}
          aria-describedby={showError('title') ? 'title-error' : undefined}
          placeholder="e.g. Prepare release notes"
        />
        {showError('title') && (
          <p className={styles.error} id="title-error" role="alert">
            {showError('title')}
          </p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows={3}
          value={values.description}
          maxLength={DESCRIPTION_MAX_LENGTH}
          onChange={handleChange('description')}
          onBlur={handleBlur('description')}
          placeholder="Optional details"
        />
        <p className={styles.counter}>
          {values.description.length}/{DESCRIPTION_MAX_LENGTH}
        </p>
        {showError('description') && (
          <p className={styles.error} role="alert">
            {showError('description')}
          </p>
        )}
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="dueDate">
            Due date <span aria-hidden="true">*</span>
          </label>
          <input
            id="dueDate"
            type="date"
            value={values.dueDate}
            onChange={handleChange('dueDate')}
            onBlur={handleBlur('dueDate')}
            aria-invalid={Boolean(showError('dueDate'))}
            aria-describedby={showError('dueDate') ? 'dueDate-error' : undefined}
          />
          {showError('dueDate') && (
            <p className={styles.error} id="dueDate-error" role="alert">
              {showError('dueDate')}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="status">Status</label>
          <select id="status" value={values.status} onChange={handleChange('status')}>
            {STATUS_LIST.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          {showError('status') && (
            <p className={styles.error} role="alert">
              {showError('status')}
            </p>
          )}
        </div>
      </div>

      <div className={dialogStyles.actions}>
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {task ? 'Save changes' : 'Add task'}
        </Button>
      </div>
    </form>
  )
}
