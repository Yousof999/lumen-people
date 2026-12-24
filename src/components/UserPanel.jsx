import { useEffect } from 'react'
import { fullName, toneFor } from '../lib/format'
import Portrait from './Portrait'

export default function UserPanel({ user, onClose }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!user) return null

  const tone = toneFor(user.company?.department)
  const facts = [
    ['Role', user.company?.title],
    ['Team', user.company?.department],
    ['Company', user.company?.name],
    ['Email', user.email],
    ['Phone', user.phone],
    ['Age', user.age ? String(user.age) : ''],
    ['University', user.university],
    ['City', user.address?.city],
    ['Country', user.address?.country],
  ].filter(([, value]) => value)

  return (
    <div className="overlay" role="presentation" onClick={onClose}>
      <aside
        className="panel"
        role="dialog"
        aria-modal="true"
        aria-label={fullName(user)}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="close" onClick={onClose}>
          Close
        </button>

        <header className="panel-head">
          <Portrait user={{ ...user, tone }} large />
          <p className="eyebrow">@{user.username}</p>
          <h2>{fullName(user)}</h2>
          <p className="panel-role">{user.company?.title}</p>
        </header>

        <dl className="facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  )
}
