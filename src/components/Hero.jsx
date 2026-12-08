import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin } from 'lucide-react'
import { profile as fallback } from '../data'
import { useData } from '../api'
import { fade } from './ui'
import Avatar from './Avatar'

const stack = ['React', 'Next.js', 'Tailwind', 'PostgreSQL', 'MongoDB', 'Prisma', 'Socket.IO', 'RAG · LLM']

export default function Hero() {
  const profile = useData('profile', fallback)
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }} transition={{ duration: 8, repeat: Infinity }}
        className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-accent blur-[140px]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-12 pt-28 lg:flex-row lg:items-center lg:justify-between lg:pb-0 lg:pt-24">
        <div className="min-w-0">
        <motion.p variants={fade} initial="hidden" animate="show" custom={0}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 font-mono text-xs text-zinc-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> {profile.experienceYears} years experience · Available for new projects
        </motion.p>
        <motion.h1 variants={fade} initial="hidden" animate="show" custom={1}
          className="mt-6 text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl xl:text-7xl">
          {profile.name}<br /><span className="text-zinc-500">{profile.role}.</span>
        </motion.h1>
        <motion.p variants={fade} initial="hidden" animate="show" custom={2} className="mt-6 max-w-2xl text-lg text-zinc-400">
          {profile.tagline}
        </motion.p>
        <motion.div variants={fade} initial="hidden" animate="show" custom={3} className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#projects" className="group inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-zinc-200">
            View projects <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </a>
          <a href={profile.github} className="rounded-md border border-line p-3 text-zinc-400 transition hover:border-zinc-600 hover:text-white" aria-label="GitHub"><Github size={18} /></a>
          <a href={profile.linkedin} className="rounded-md border border-line p-3 text-zinc-400 transition hover:border-zinc-600 hover:text-white" aria-label="LinkedIn"><Linkedin size={18} /></a>
        </motion.div>
        <motion.ul variants={fade} initial="hidden" animate="show" custom={4} className="mt-16 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-zinc-500">
          {stack.map((s) => <li key={s}>{s}</li>)}
        </motion.ul>
        </div>
        <motion.div variants={fade} initial="hidden" animate="show" custom={2} className="order-first shrink-0 lg:order-none">
          <div className="relative w-fit">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-accent/50 to-transparent blur-xl" />
            <Avatar src={profile.image} name={profile.name} className="relative h-32 w-32 text-4xl ring-4 ring-line sm:h-40 sm:w-40 lg:h-64 lg:w-64 lg:text-7xl" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
