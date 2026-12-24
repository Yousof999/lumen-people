import { useState } from 'react'
import { initials } from '../lib/format'

export default function Portrait({ user, large = false }) {
  const [failed, setFailed] = useState(false)

  return (
    <span className={`portrait ${large ? 'large' : ''}`} style={{ '--tone': user.tone }}>
      {failed ? (
        <span className="fallback">{initials(user)}</span>
      ) : (
        <img src={user.image} alt="" onError={() => setFailed(true)} />
      )}
    </span>
  )
}
