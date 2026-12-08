import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Mail, Inbox } from 'lucide-react'
import { fetchMessages } from '../store/thunks'
import { Spinner } from './ui'

export default function Messages() {
  const dispatch = useDispatch()
  const { messages, loading } = useSelector((s) => s.admin)
  useEffect(() => { dispatch(fetchMessages()) }, [dispatch])
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-white">Messages</h1>
      <p className="mt-1 text-sm text-zinc-500">Submissions from your contact form, newest first.</p>
      <div className="mt-8 space-y-3">
        {loading && !messages.length && <div className="flex justify-center py-16 text-zinc-500"><Spinner size={22} /></div>}
        {!loading && !messages.length && <div className="flex flex-col items-center rounded-xl border border-dashed border-line py-16 text-zinc-500"><Inbox size={28} /><p className="mt-3 text-sm">No messages yet</p></div>}
        {messages.map((m) => (
          <article key={m.id} className="rounded-xl border border-line bg-panel p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 font-medium text-accent">{m.name?.[0]?.toUpperCase()}</span>
                <div>
                  <p className="font-medium text-white">{m.name}</p>
                  <a href={`mailto:${m.email}`} className="text-xs text-zinc-500 hover:text-accent">{m.email}</a>
                </div>
              </div>
              <time className="font-mono text-xs text-zinc-600">{new Date(m.createdAt).toLocaleString()}</time>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-sm text-zinc-400">{m.message}</p>
            <a href={`mailto:${m.email}`} className="mt-4 inline-flex items-center gap-1.5 text-xs text-accent hover:underline"><Mail size={13} /> Reply</a>
          </article>
        ))}
      </div>
    </div>
  )
}
