import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Lock, Menu, X } from 'lucide-react'
import { profile as fallback } from '../data'
import { useData } from '../api'
import Avatar from './Avatar'

const links = ['about', 'skills', 'services', 'projects', 'experience', 'contact']

export default function Navbar() {
  const profile = useData('profile', fallback)
  const [open, setOpen] = useState(false)
  return (
    <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-ink/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold text-white">
          <Avatar src={profile.image} name={profile.name} className="h-9 w-9 text-xs ring-2 ring-line" />
          <span className="hidden leading-tight sm:block">
            {profile.name}
            <span className="block text-[11px] font-normal text-zinc-500">{profile.role}</span>
          </span>
        </a>
        <ul className="hidden gap-8 text-sm md:flex">
          {links.map((l) => (
            <li key={l}><a href={`#${l}`} className="capitalize text-zinc-400 transition hover:text-white">{l}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link to="/admin" className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-sm text-zinc-300 transition hover:border-zinc-600 hover:text-white"><Lock size={13} /> Admin</Link>
          <a href="#contact" className="hidden rounded-md bg-white px-3.5 py-1.5 text-sm font-medium text-black transition hover:bg-zinc-200 sm:block">Hire me</a>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}
            className="rounded-md border border-line p-2 text-zinc-300 md:hidden">{open ? <X size={16} /> : <Menu size={16} />}</button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line/70 bg-ink px-4 md:hidden">
            {[...links, ].map((l) => (
              <li key={l}><a href={`#${l}`} onClick={() => setOpen(false)} className="block border-b border-line/50 py-3 text-sm capitalize text-zinc-300 last:border-0">{l}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
