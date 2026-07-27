import { useEffect, useMemo, useReducer } from 'react'
import { TaskContext } from './TaskContext'
import { ACTIONS, initialState, taskReducer } from './taskReducer'
import { loadTasks, saveTasks } from '../utils/storage'

const init = (base) => ({ ...base, tasks: loadTasks() })

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState, init)

  // Persist on every task change.
  useEffect(() => {
    saveTasks(state.tasks)
  }, [state.tasks])

  const value = useMemo(
    () => ({
      tasks: state.tasks,
      statusFilter: state.statusFilter,
      sortOrder: state.sortOrder,
      addTask: (task) => dispatch({ type: ACTIONS.ADD_TASK, payload: task }),
      updateTask: (id, changes) =>
        dispatch({ type: ACTIONS.UPDATE_TASK, payload: { id, changes } }),
      deleteTask: (id) => dispatch({ type: ACTIONS.DELETE_TASK, payload: { id } }),
      setStatusFilter: (status) =>
        dispatch({ type: ACTIONS.SET_STATUS_FILTER, payload: status }),
      setSortOrder: (order) =>
        dispatch({ type: ACTIONS.SET_SORT_ORDER, payload: order }),
    }),
    [state.tasks, state.statusFilter, state.sortOrder],
  )

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}
