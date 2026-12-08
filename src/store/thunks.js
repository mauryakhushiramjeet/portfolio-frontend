import { createAsyncThunk } from '@reduxjs/toolkit'
import http, { setToken } from './http'

const make = (type, fn) =>
  createAsyncThunk(type, async (arg, { rejectWithValue }) => {
    try { return await fn(arg) } catch (e) { return rejectWithValue(e) }
  })

// ---- Public ----
export const fetchPublic = createAsyncThunk(
  'content/fetch',
  async (key, { rejectWithValue }) => {
    try { return { key, data: await http.get(`/api/${key}`) } } catch (e) { return rejectWithValue(e) }
  },
  { condition: (key, { getState }) => getState().content[key].status === 'idle' },
)
export const sendContact = make('contact/send', (body) => http.post('/api/contact', body))

// ---- Admin ----
export const login = make('admin/login', async (body) => {
  const { token } = await http.post('/api/admin/login', body)
  setToken(token)
  return token
})
export const updateProfile = make('admin/updateProfile', (body) => http.put('/api/admin/profile', body))
export const fetchMessages = make('admin/messages', () => http.get('/api/admin/messages'))

// resource: skills | services | projects | experience
export const fetchAdminList = make('admin/list', async (resource) => ({ resource, items: await http.get(`/api/admin/${resource}`) }))
export const createItem = make('admin/create', async ({ resource, body }) => ({ resource, item: await http.post(`/api/admin/${resource}`, body) }))
// PUT replaces the whole item: pass every required field
export const updateItem = make('admin/update', async ({ resource, id, body }) => ({ resource, item: await http.put(`/api/admin/${resource}/${id}`, body) }))
export const deleteItem = make('admin/delete', async ({ resource, id }) => { await http.delete(`/api/admin/${resource}/${id}`); return { resource, id } })
