import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ArrowUpRight, MessageSquare } from 'lucide-react'
import { fetchAdminList, fetchMessages } from '../store/thunks'
import { resources } from './config'

export default function Overview() {
  const dispatch = useDispatch()
  const { lists, messages } = useSelector((s) => s.admin)
  useEffect(() => {
    Object.keys(resources).forEach((r) => dispatch(fetchAdminList(r)))
    dispatch(fetchMessages())
  }, [dispatch])
  const cards = [...Object.entries(resources).map(([k, c]) => ({ to: k, label: c.label, n: lists[k].length, Icon: c.icon })),
    { to: 'messages', label: 'Messages', n: messages.length, Icon: MessageSquare }]
  return (
    <div>
      <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
      <p className="mt-1 text-sm text-zinc-500">Welcome back. Manage everything shown on your portfolio.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ to, label, n, Icon }) => (
          <Link key={to} to={to} className="group rounded-xl border border-line bg-panel p-5 transition hover:border-accent/60">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent"><Icon size={18} /></span>
              <ArrowUpRight size={16} className="text-zinc-600 transition group-hover:text-accent" />
            </div>
            <p className="mt-5 text-3xl font-semibold text-white">{n}</p>
            <p className="text-sm text-zinc-500">{label}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
