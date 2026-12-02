import { Outlet } from 'react-router-dom'
import { BottomNav } from './BottomNav'

export function PhoneShell() {
  return (
    <div className="stage">
      <div className="phone">
        <div className="status-bar">
          <span>9:41</span>
          <span className="status-icons">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="screen">
          <Outlet />
        </div>
        <BottomNav />
      </div>
    </div>
  )
}
