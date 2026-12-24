import UserCard from './UserCard'

export default function UserGrid({ users, status, error, onRetry, selectedId, onSelect }) {
  if (status === 'loading') {
    return (
      <div className="grid" aria-busy="true" aria-live="polite">
        {Array.from({ length: 8 }, (_, index) => (
          <div className="card skeleton" key={index} />
        ))}
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="notice">
        <h3>The directory did not load</h3>
        <p>{error}</p>
        <button type="button" onClick={onRetry}>
          Try again
        </button>
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <div className="notice">
        <h3>No one matches that search</h3>
        <p>Try another name, city, or department.</p>
      </div>
    )
  }

  return (
    <div className="grid">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          selected={user.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
