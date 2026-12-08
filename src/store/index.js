import { configureStore } from '@reduxjs/toolkit'
import { contentSlice, contactSlice, adminSlice, logout } from './slices'
import { setUnauthorizedHandler } from './http'

export const store = configureStore({
  reducer: { content: contentSlice.reducer, contact: contactSlice.reducer, admin: adminSlice.reducer },
})

// 401 from interceptor -> clear session
setUnauthorizedHandler(() => store.dispatch(logout()))
