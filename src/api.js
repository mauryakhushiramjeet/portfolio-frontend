import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPublic } from './store/thunks'

// Returns API data from the store; falls back to static data.js while loading/failed/empty
export function useData(key, fallback) {
  const dispatch = useDispatch()
  const data = useSelector((s) => s.content[key].data)
  useEffect(() => { dispatch(fetchPublic(key)) }, [dispatch, key])
  const ok = Array.isArray(data) ? data.length : data && Object.keys(data).length
  return ok ? data : fallback
}
