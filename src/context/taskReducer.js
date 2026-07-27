import { SORT_ORDER, STATUS_FILTER_ALL } from '../constants/taskConstants'

export const ACTIONS = {
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  SET_STATUS_FILTER: 'SET_STATUS_FILTER',
  SET_SORT_ORDER: 'SET_SORT_ORDER',
}

export const initialState = {
  tasks: [],
  statusFilter: STATUS_FILTER_ALL,
  sortOrder: SORT_ORDER.ASC,
}

const createId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `task_${Date.now()}_${Math.random().toString(16).slice(2)}`

export function taskReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_TASK: {
      const now = new Date().toISOString()
      const task = {
        id: createId(),
        ...action.payload,
        createdAt: now,
        updatedAt: now,
      }
      return { ...state, tasks: [task, ...state.tasks] }
    }

    case ACTIONS.UPDATE_TASK: {
      const { id, changes } = action.payload
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === id
            ? { ...task, ...changes, updatedAt: new Date().toISOString() }
            : task,
        ),
      }
    }

    case ACTIONS.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
      }

    case ACTIONS.SET_STATUS_FILTER:
      return { ...state, statusFilter: action.payload }

    case ACTIONS.SET_SORT_ORDER:
      return { ...state, sortOrder: action.payload }

    default:
      return state
  }
}
