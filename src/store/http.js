import axios from 'axios'

export const TOKEN_KEY = 'admin_token'
const get = () => { try { return localStorage.getItem(TOKEN_KEY) } catch { return null } }
export const setToken = (t) => { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY) } catch {} }

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

let onUnauthorized = () => {}
export const setUnauthorizedHandler = (fn) => { onUnauthorized = fn }

// Attach admin token
http.interceptors.request.use((cfg) => {
  const t = get()
  if (t) cfg.headers.Authorization = `Bearer ${t}`
  return cfg
})

// Unwrap { data } and normalize { error: { message, details } }
http.interceptors.response.use(
  (res) => res.data?.data,
  (err) => {
    const status = err.response?.status
    const e = err.response?.data?.error
    if (status === 401 && !err.config?.url?.endsWith('/admin/login')) { setToken(null); onUnauthorized() }
    return Promise.reject({
      status,
      message: e?.message || err.message || 'Request failed',
      details: e?.details || [],
    })
  },
)

export default http
