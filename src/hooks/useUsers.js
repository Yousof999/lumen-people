import { useCallback, useEffect, useState } from 'react'

const ENDPOINT = 'https://dummyjson.com/users?limit=0'

export function useUsers() {
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    setStatus('loading')
    setError('')
    try {
      const response = await fetch(ENDPOINT)
      if (!response.ok) {
        throw new Error(`DummyJSON responded with ${response.status}`)
      }
      const data = await response.json()
      setUsers(Array.isArray(data.users) ? data.users : [])
      setStatus('ready')
    } catch (err) {
      setUsers([])
      setError(err instanceof Error ? err.message : 'Could not load people')
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      reload()
    }, 0)
    return () => clearTimeout(timer)
  }, [reload])

  return { users, status, error, reload }
}
