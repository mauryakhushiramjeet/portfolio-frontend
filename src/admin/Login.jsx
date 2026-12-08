import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, Mail, ArrowLeft, ShieldCheck } from 'lucide-react'
import { login } from '../store/thunks'
import { clearError } from '../store/slices'
import { inputCls, btnPrimary, Spinner } from './ui'

export default function Login() {
  const dispatch = useDispatch()
  const { token, loading, error } = useSelector((s) => s.admin)
  const [f, setF] = useState({ email: '', password: '' })
  if (token) return <Navigate to="/admin" replace />
  const submit = (e) => { e.preventDefault(); dispatch(login(f)) }
  const set = (k) => (e) => { if (error) dispatch(clearError()); setF({ ...f, [k]: e.target.value }) }
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute left-1/2 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/30 blur-[120px]" />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="relative w-full max-w-sm rounded-2xl border border-line bg-panel/90 p-8 shadow-2xl backdrop-blur">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent"><ShieldCheck size={24} /></div>
        <h1 className="mt-5 text-center text-2xl font-semibold text-white">Admin sign in</h1>
        <p className="mt-1 text-center text-sm text-zinc-500">Manage your portfolio content</p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-3 text-zinc-600" />
            <input required type="email" autoComplete="username" placeholder="Email" value={f.email} onChange={set('email')} className={`${inputCls} pl-10`} />
          </div>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-3 text-zinc-600" />
            <input required type="password" autoComplete="current-password" placeholder="Password" value={f.password} onChange={set('password')} className={`${inputCls} pl-10`} />
          </div>
          {error && <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">{error}</p>}
          <button disabled={loading} className={`${btnPrimary} w-full`}>{loading ? <Spinner /> : 'Sign in'}</button>
        </form>
        <Link to="/" className="mt-6 flex items-center justify-center gap-1.5 text-xs text-zinc-500 hover:text-white"><ArrowLeft size={13} /> Back to portfolio</Link>
      </motion.div>
    </div>
  )
}
