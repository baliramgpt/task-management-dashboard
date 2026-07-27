import { TaskBoard } from '../components/TaskBoard'

export default function AllTasks() {
  return (
    <TaskBoard
      title="All Tasks"
      description="Add, edit, filter and sort everything on your plate."
      emptyMessage="No tasks match the current filter. Try a different status or add a new task."
    />
  )
}
