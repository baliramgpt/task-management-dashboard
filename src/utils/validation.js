import {
  DESCRIPTION_MAX_LENGTH,
  STATUS_LIST,
  TITLE_MAX_LENGTH,
} from '../constants/taskConstants'
import { isValidISODate } from './date'

/**
 * Validates the task form values.
 * @returns {Record<string, string>} field name -> error message. Empty when valid.
 */
export function validateTask(values) {
  const errors = {}
  const title = (values.title ?? '').trim()
  const description = (values.description ?? '').trim()

  if (!title) {
    errors.title = 'Title is required.'
  } else if (title.length > TITLE_MAX_LENGTH) {
    errors.title = `Title must be ${TITLE_MAX_LENGTH} characters or fewer.`
  }

  if (description.length > DESCRIPTION_MAX_LENGTH) {
    errors.description = `Description must be ${DESCRIPTION_MAX_LENGTH} characters or fewer.`
  }

  if (!values.dueDate) {
    errors.dueDate = 'Due date is required.'
  } else if (!isValidISODate(values.dueDate)) {
    errors.dueDate = 'Enter a valid date.'
  }

  if (!STATUS_LIST.includes(values.status)) {
    errors.status = 'Select a valid status.'
  }

  return errors
}

export const hasErrors = (errors) => Object.keys(errors).length > 0
