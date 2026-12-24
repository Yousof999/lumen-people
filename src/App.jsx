import { useMemo, useState } from 'react'
import Sidebar from './components/Sidebar'
import Toolbar from './components/Toolbar'
import UserGrid from './components/UserGrid'
import UserPanel from './components/UserPanel'
import { useUsers } from './hooks/useUsers'

export default function App() {
  const { users, status, error, reload } = useUsers()
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('All')
  const [sort, setSort] = useState('name')
  const [selectedId, setSelectedId] = useState(null)

  const departments = useMemo(() => {
    const names = new Set(users.map((user) => user.company?.department).filter(Boolean))
    return ['All', ...Array.from(names).sort((a, b) => a.localeCompare(b))]
  }, [users])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const list = users.filter((user) => {
      const inDepartment = department === 'All' || user.company?.department === department
      if (!inDepartment) return false
      if (!needle) return true
      const haystack = [
        user.firstName,
        user.lastName,
        user.username,
        user.email,
        user.company?.name,
        user.company?.title,
        user.company?.department,
        user.address?.city,
        user.address?.country,
        user.university,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return haystack.includes(needle)
    })

    return list.sort((a, b) => {
      if (sort === 'age') return a.age - b.age
      if (sort === 'company') {
        return (a.company?.name || '').localeCompare(b.company?.name || '')
      }
      return (
        a.firstName.localeCompare(b.firstName) || a.lastName.localeCompare(b.lastName)
      )
    })
  }, [users, query, department, sort])

  const selected = users.find((user) => user.id === selectedId) ?? null

  return (
    <div className="shell">
      <Sidebar
        departments={departments}
        department={department}
        onDepartment={setDepartment}
        total={users.length}
        visible={status === 'ready' ? visible.length : 0}
      />
      <main>
        <Toolbar
          query={query}
          onQuery={setQuery}
          sort={sort}
          onSort={setSort}
          visible={status === 'ready' ? visible.length : '—'}
          department={department}
        />
        <UserGrid
          users={visible}
          status={status}
          error={error}
          onRetry={reload}
          selectedId={selectedId}
          onSelect={(user) => setSelectedId(user.id)}
        />
      </main>
      <UserPanel user={selected} onClose={() => setSelectedId(null)} />
    </div>
  )
}
