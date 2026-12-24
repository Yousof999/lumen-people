import { fullName, locationLine, toneFor } from '../lib/format'
import Portrait from './Portrait'

export default function UserCard({ user, selected, onSelect }) {
  const tone = toneFor(user.company?.department)
  const name = fullName(user)

  return (
    <article className={`card ${selected ? 'is-selected' : ''}`}>
      <button type="button" className="card-hit" onClick={() => onSelect(user)}>
        <Portrait user={{ ...user, tone }} />
        <span className="card-copy">
          <span className="pill" style={{ '--tone': tone }}>
            {user.company?.department || 'Unassigned'}
          </span>
          <strong>{name}</strong>
          <em>{user.company?.title}</em>
          <span className="quiet">{user.company?.name}</span>
          <span className="quiet">{locationLine(user)}</span>
        </span>
      </button>
    </article>
  )
}
