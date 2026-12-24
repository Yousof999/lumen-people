export default function Sidebar({
  departments,
  department,
  onDepartment,
  total,
  visible,
}) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="mark" aria-hidden="true">
          L
        </span>
        <div>
          <p className="eyebrow">Directory</p>
          <h1>Lumen</h1>
        </div>
      </div>

      <p className="lede">
        Fictional colleagues from the DummyJSON users API, arranged like a studio roster.
      </p>

      <dl className="tally">
        <div>
          <dt>People</dt>
          <dd>{total}</dd>
        </div>
        <div>
          <dt>Showing</dt>
          <dd>{visible}</dd>
        </div>
        <div>
          <dt>Teams</dt>
          <dd>{Math.max(departments.length - 1, 0)}</dd>
        </div>
      </dl>

      <nav className="dept-nav" aria-label="Departments">
        <p className="nav-label">Departments</p>
        <ul>
          {departments.map((name) => (
            <li key={name}>
              <button
                type="button"
                className={name === department ? 'is-active' : ''}
                onClick={() => onDepartment(name)}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
