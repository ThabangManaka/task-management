import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Avatars } from '../components/Avatars'
import { hours, tasks, weekDays } from '../data'
import { BackIcon, FilterIcon, MoreIcon } from '../icons'

export function Calendar() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(20)
  const scheduled = tasks.filter((task) => task.calendar)

  return (
    <div className="page calendar">
      <header className="topbar">
        <button type="button" className="icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackIcon />
        </button>
        <h1>Calendar</h1>
        <button type="button" className="icon-btn" aria-label="Filter">
          <FilterIcon />
        </button>
      </header>

      <div className="week">
        {weekDays.map((day) => (
          <button
            key={day.date}
            type="button"
            className={day.date === selected ? 'day active' : 'day'}
            onClick={() => setSelected(day.date)}
          >
            <span>{day.date}</span>
            <small>{day.day}</small>
          </button>
        ))}
      </div>

      <h2 className="today-title">Today Task</h2>

      <div className="timeline">
        {hours.map((hour) => {
          const task = scheduled.find((item) => item.calendar?.hour === hour)
          return (
            <div key={hour} className="time-row">
              <span className="hour">{hour}</span>
              {task?.calendar ? (
                <Link to={`/tasks/${task.id}`} className={`event ${task.calendar.color}`}>
                  <div>
                    <h3>{task.id === 'wireframe' ? task.subtitle : task.title}</h3>
                    <p>{task.id === 'wireframe' ? 'SaaS landing page' : task.subtitle}</p>
                    <small>{task.calendar.timeRange}</small>
                  </div>
                  <div className="event-side">
                    <MoreIcon />
                    <Avatars people={task.members} extra={task.extraMembers} size={24} />
                  </div>
                </Link>
              ) : (
                <div className="event empty" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
