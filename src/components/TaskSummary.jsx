import { useMemo } from 'react'
import { STATUS_FILTER_ALL, STATUS_LIST } from '../constants/taskConstants'
import { useTasks } from '../hooks/useTasks'
import { countByStatus } from '../utils/taskSelectors'
import styles from './TaskSummary.module.css'

/**
 * Counts per status across all tasks. When `interactive`, each tile also
 * applies the matching status filter.
 */
export function TaskSummary({ interactive = false }) {
  const { tasks, statusFilter, setStatusFilter } = useTasks()
  const counts = useMemo(() => countByStatus(tasks), [tasks])

  const tiles = [
    { label: 'Total', value: counts.total, filter: STATUS_FILTER_ALL },
    ...STATUS_LIST.map((status) => ({
      label: status,
      value: counts[status],
      filter: status,
    })),
  ]

  return (
    <section className={styles.summary} aria-label="Task summary">
      {tiles.map(({ label, value, filter }) => {
        const active = interactive && statusFilter === filter
        const className = `${styles.card} ${active ? styles.active : ''}`
        const content = (
          <>
            <span className={styles.value}>{value}</span>
            <span className={styles.label}>{label}</span>
          </>
        )

        return interactive ? (
          <button
            key={label}
            type="button"
            className={className}
            aria-pressed={active}
            onClick={() => setStatusFilter(filter)}
          >
            {content}
          </button>
        ) : (
          <div key={label} className={className}>
            {content}
          </div>
        )
      })}
    </section>
  )
}
