import { TaskBoard } from '../components/TaskBoard'
import { STATUS } from '../constants/taskConstants'

export default function CompletedTasks() {
  return (
    <TaskBoard
      title="Completed Tasks"
      description="Everything you have already finished."
      lockedStatus={STATUS.COMPLETED}
      allowAdd={false}
      emptyMessage="Nothing completed yet. Move a task to Completed to see it here."
    />
  )
}
