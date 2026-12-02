import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PhoneShell } from './components/PhoneShell'
import { Calendar } from './pages/Calendar'
import { Home } from './pages/Home'
import { SimplePage } from './pages/SimplePage'
import { TaskDetail } from './pages/TaskDetail'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PhoneShell />}>
          <Route path="/" element={<Home />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/tasks/:id" element={<TaskDetail />} />
          <Route path="/files" element={<SimplePage title="Files" copy="Project files and shared links will show up here." />} />
          <Route path="/settings" element={<SimplePage title="Settings" copy="Profile and notification settings will show up here." />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
