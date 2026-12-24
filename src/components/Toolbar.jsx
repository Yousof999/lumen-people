export default function Toolbar({ query, onQuery, sort, onSort, visible, department }) {
  return (
    <header className="toolbar">
      <div>
        <p className="eyebrow">Now viewing</p>
        <h2>
          {department === 'All' ? 'Everyone' : department}
          <span>{visible}</span>
        </h2>
      </div>

      <div className="controls">
        <label className="search">
          <span className="sr-only">Search people</span>
          <input
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder="Search name, role, city, company"
            type="search"
          />
        </label>

        <label className="sort">
          <span>Sort</span>
          <select value={sort} onChange={(event) => onSort(event.target.value)}>
            <option value="name">Name</option>
            <option value="age">Age</option>
            <option value="company">Company</option>
          </select>
        </label>
      </div>
    </header>
  )
}
