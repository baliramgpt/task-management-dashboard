import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import { TaskProvider } from './context/TaskProvider'
import AllTasks from './pages/AllTasks'
import CompletedTasks from './pages/CompletedTasks'
import styles from './App.module.css'

const navClass = ({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`

export default function App() {
  return (
    <TaskProvider>
      <div className={styles.app}>
        <nav className={styles.nav}>
          <span className={styles.brand}>Task Dashboard</span>
          <div className={styles.links}>
            <NavLink to="/tasks" end className={navClass}>
              All Tasks
            </NavLink>
            <NavLink to="/tasks/completed" className={navClass}>
              Completed Tasks
            </NavLink>
          </div>
        </nav>

        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<Navigate to="/tasks" replace />} />
            <Route path="/tasks" element={<AllTasks />} />
            <Route path="/tasks/completed" element={<CompletedTasks />} />
            <Route path="*" element={<Navigate to="/tasks" replace />} />
          </Routes>
        </main>
      </div>
    </TaskProvider>
  )
}
