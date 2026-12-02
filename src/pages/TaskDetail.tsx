import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Avatars } from '../components/Avatars'
import { tasks } from '../data'
import { BackIcon, EditIcon, PlusIcon } from '../icons'

const statusLabel = {
  'in-process': 'In Process',
  reviewing: 'Reviewing',
  'on-hold': 'On Hold',
  complete: 'Complete',
}

export function TaskDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const task = tasks.find((item) => item.id === id) ?? tasks[1]
  const [checks, setChecks] = useState(task.checklist)

  return (
    <div className="page detail">
      <header className="topbar">
        <button type="button" className="icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <BackIcon />
        </button>
        <h1>Task Detail</h1>
        <button type="button" className="icon-btn" aria-label="Edit">
          <EditIcon />
        </button>
      </header>

      <p className="eyebrow">Task Title</p>
      <h2 className="detail-title">{task.title}</h2>

      <div className="chips">
        <span className="chip high">{task.priority}</span>
        <span className="chip process">{statusLabel[task.status]}</span>
      </div>

      <p className="eyebrow">Team Members</p>
      <Avatars people={task.members} extra={task.extraMembers} size={36} />

      <p className="eyebrow">Project Description</p>
      <p className="description">{task.description}</p>

      <p className="eyebrow">File & Links</p>
      <div className="files">
        {task.files.map((file) => (
          <button key={file.name} type="button" className={`file ${file.type}`} aria-label={file.name}>
            {file.type === 'pdf' ? 'PDF' : 'DOC'}
          </button>
        ))}
        <button type="button" className="file add" aria-label="Add file">
          <PlusIcon />
        </button>
      </div>

      <div className="section-head tight">
        <h2>Task</h2>
        <button type="button">Add new task</button>
      </div>

      <ul className="checklist">
        {checks.map((item) => (
          <li key={item.id}>
            <label className={item.done ? 'done' : undefined}>
              <input
                type="checkbox"
                checked={item.done}
                onChange={() =>
                  setChecks((current) =>
                    current.map((entry) =>
                      entry.id === item.id ? { ...entry, done: !entry.done } : entry,
                    ),
                  )
                }
              />
              <span>{item.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
