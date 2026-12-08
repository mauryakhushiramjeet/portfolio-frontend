import { useState } from 'react'
import { NavLink, Outlet, Link, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { LayoutDashboard, UserRound, MessageSquare, LogOut, ExternalLink, Menu, X } from 'lucide-react'
import { logout } from '../store/slices'
import { resources } from './config'
import { ToastProvider } from './ui'
import Avatar from '../components/Avatar'
import { useData } from '../api'
import { profile as fallback } from '../data'

const nav = [
  { to: '/admin', label: 'Dashboard', Icon: LayoutDashboard, end: true },
  { to: '/admin/profile', label: 'Profile', Icon: UserRound },
  ...Object.entries(resources).map(([k, c]) => ({ to: `/admin/${k}`, label: c.label, Icon: c.icon })),
  { to: '/admin/messages', label: 'Messages', Icon: MessageSquare },
]

const Brand = ({ profile }) => (
  <div className="flex min-w-0 items-center gap-3">
    <Avatar src={profile.image} name={profile.name} className="h-9 w-9 text-sm" />
    <div className="min-w-0 leading-tight">
      <p className="truncate text-sm font-semibold text-white">{profile.name}</p>
      <p className="text-[11px] text-zinc-500">Portfolio CMS</p>
    </div>
  </div>
)

export default function Layout() {
  const dispatch = useDispatch()
  const token = useSelector((s) => s.admin.token)
  const [open, setOpen] = useState(false)
  const profile = useData('profile', fallback)
  if (!token) return <Navigate to="/admin/login" replace />
  const link = ({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${isActive ? 'bg-accent/15 text-white' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}`
  return (
    <ToastProvider>
      <div className="min-h-screen lg:pl-64">
        <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-panel transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <Brand profile={profile} />
            <button className="lg:hidden text-zinc-400" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
          </div>
          <nav className="flex-1 space-y-1 overflow-y-auto p-3">
            {nav.map(({ to, label, Icon, end }) => (
              <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={link}><Icon size={17} /> {label}</NavLink>
            ))}
          </nav>
          <div className="space-y-1 border-t border-line p-3">
            <Link to="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-400 hover:bg-white/5 hover:text-white"><ExternalLink size={17} /> View site</Link>
            <button onClick={() => dispatch(logout())} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-400 hover:bg-red-500/10 hover:text-red-400"><LogOut size={17} /> Sign out</button>
          </div>
        </aside>
        {open && <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setOpen(false)} />}
        <header className="sticky top-0 z-20 flex h-16 items-center border-b border-line bg-ink/80 px-4 backdrop-blur lg:hidden">
          <button onClick={() => setOpen(true)} className="mr-3 text-zinc-300" aria-label="Open menu"><Menu size={20} /></button>
          <Brand profile={profile} />
        </header>
        <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:py-12"><Outlet /></main>
      </div>
    </ToastProvider>
  )
}
