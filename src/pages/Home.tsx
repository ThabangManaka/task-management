import { Link } from 'react-router-dom'
import { Avatars } from '../components/Avatars'
import { currentUser, members, overview, tasks } from '../data'
import {
  BellIcon,
  BookmarkIcon,
  CheckCircleIcon,
  ClockIcon,
  CommentIcon,
  DocListIcon,
  PauseUsersIcon,
  PeopleIcon,
} from '../icons'

const overviewIcons = {
  blue: DocListIcon,
  yellow: PeopleIcon,
  purple: PauseUsersIcon,
  green: CheckCircleIcon,
}

const overviewMembers = {
  blue: { people: [members[0], members[1], members[2]], extra: 1 },
  yellow: { people: [members[3], members[4]], extra: 0 },
  purple: { people: [members[5], members[0]], extra: 1 },
  green: { people: [members[2], members[1]], extra: 1 },
}

export function Home() {
  const featured = tasks[0]

  return (
    <div className="page home">
      <header className="home-header">
        <img className="avatar lg" src={currentUser.avatar} alt={currentUser.name} />
        <div>
          <h1>{currentUser.name}</h1>
          <p>Welcome back</p>
        </div>
        <button className="icon-btn notify" type="button" aria-label="Notifications">
          <BellIcon />
          <span className="badge" />
        </button>
      </header>

      <section className="section-head">
        <h2>Task Category</h2>
        <button type="button">View More</button>
      </section>

      <Link to={`/tasks/${featured.id}`} className="featured-card">
        <div className="featured-top">
          <span className="pill">{featured.priority}</span>
          <BookmarkIcon />
        </div>
        <h3>{featured.title}</h3>
        <div className="progress-row">
          <span>Progress</span>
          <strong>{featured.progress}%</strong>
        </div>
        <div className="progress-bar">
          <span style={{ width: `${featured.progress}%` }} />
        </div>
        <div className="featured-meta">
          <Avatars people={featured.members} extra={featured.extraMembers} />
          <span>
            <CommentIcon /> {featured.comments}
          </span>
          <span>
            <ClockIcon /> {featured.daysLeft} days
          </span>
        </div>
      </Link>

      <div className="dots" aria-hidden>
        <i className="on" />
        <i />
        <i />
      </div>

      <section className="section-head">
        <h2>Task Overview</h2>
        <button type="button">View More</button>
      </section>

      <div className="overview-grid">
        {overview.map((item) => {
          const Icon = overviewIcons[item.tone as keyof typeof overviewIcons]
          const people = overviewMembers[item.tone as keyof typeof overviewMembers]
          return (
            <Link key={item.status} to="/calendar" className={`overview-card ${item.tone}`}>
              <span className="overview-icon">
                <Icon />
              </span>
              <h3>{item.title}</h3>
              <Avatars people={people.people} extra={people.extra} size={24} />
              <p>
                {item.count} tasks, {item.date}
              </p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
