import { createSlice, isPending, isFulfilled, isRejected } from '@reduxjs/toolkit'
import * as t from './thunks'
import { setToken } from './http'

const KEYS = ['profile', 'skills', 'services', 'projects', 'experience']
const initialContent = Object.fromEntries(KEYS.map((k) => [k, { data: null, status: 'idle', error: null }]))

export const contentSlice = createSlice({
  name: 'content',
  initialState: initialContent,
  reducers: {},
  extraReducers: (b) => b
    .addCase(t.fetchPublic.pending, (s, { meta }) => { s[meta.arg].status = 'loading' })
    .addCase(t.fetchPublic.fulfilled, (s, { payload }) => { Object.assign(s[payload.key], { data: payload.data, status: 'done', error: null }) })
    .addCase(t.updateProfile.fulfilled, (s, { payload, meta }) => { Object.assign(s.profile, { data: { ...meta.arg.body, ...(meta.arg.removed ? { image: '' } : {}), ...payload }, status: 'done' }) })
    .addCase(t.fetchPublic.rejected, (s, { meta, payload }) => { Object.assign(s[meta.arg], { status: 'failed', error: payload?.message }) }),
})

export const contactSlice = createSlice({
  name: 'contact',
  initialState: { status: 'idle', error: null, details: [] },
  reducers: { resetContact: () => ({ status: 'idle', error: null, details: [] }) },
  extraReducers: (b) => b
    .addCase(t.sendContact.pending, (s) => { s.status = 'sending'; s.error = null; s.details = [] })
    .addCase(t.sendContact.fulfilled, (s) => { s.status = 'done' })
    .addCase(t.sendContact.rejected, (s, { payload }) => { s.status = 'error'; s.error = payload?.message; s.details = payload?.details || [] }),
})

let tokenInit = null
try { tokenInit = localStorage.getItem('admin_token') } catch {}

export const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    token: tokenInit, loading: false, error: null, details: [],
    lists: { skills: [], services: [], projects: [], experience: [] },
    messages: [],
  },
  reducers: {
    logout: (s) => { setToken(null); s.token = null },
    clearError: (s) => { s.error = null; s.details = [] },
  },
  extraReducers: (b) => {
    b.addCase(t.login.fulfilled, (s, { payload }) => { s.token = payload })
      .addCase(t.fetchAdminList.fulfilled, (s, { payload }) => { s.lists[payload.resource] = payload.items })
      .addCase(t.createItem.fulfilled, (s, { payload }) => { s.lists[payload.resource].push(payload.item) })
      .addCase(t.updateItem.fulfilled, (s, { payload }) => {
        const l = s.lists[payload.resource]; const i = l.findIndex((x) => x.id === payload.item.id)
        if (i > -1) l[i] = payload.item
      })
      .addCase(t.deleteItem.fulfilled, (s, { payload }) => { s.lists[payload.resource] = s.lists[payload.resource].filter((x) => x.id !== payload.id) })
      .addCase(t.fetchMessages.fulfilled, (s, { payload }) => { s.messages = payload })
    const admin = [t.login, t.updateProfile, t.fetchMessages, t.fetchAdminList, t.createItem, t.updateItem, t.deleteItem]
    b.addMatcher(isPending(...admin), (s) => { s.loading = true; s.error = null; s.details = [] })
      .addMatcher(isFulfilled(...admin), (s) => { s.loading = false })
      .addMatcher(isRejected(...admin), (s, { payload }) => { s.loading = false; s.error = payload?.message; s.details = payload?.details || [] })
  },
})

export const { resetContact } = contactSlice.actions
export const { logout, clearError } = adminSlice.actions
