import { useFormik } from 'formik'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Phone, Lock, ArrowUpRight, Github, Mail, CreditCard, Cpu, Radio, Layers } from 'lucide-react'
import * as d from '../data'
import { useDispatch, useSelector } from 'react-redux'
import { useData } from '../api'
import { sendContact } from '../store/thunks'
import { Section, Reveal, Tag } from './ui'

const LIMITS = { name: 100, email: 200, message: 5000 } // match backend validators
const icons = { layers: Layers, card: CreditCard, radio: Radio, cpu: Cpu }

export const About = () => {
  const p = useData('profile', d.profile)
  return (
    <Section id="about" label="01 / About" title="Building products end to end">
      <Reveal className="max-w-3xl space-y-4 text-lg text-zinc-400">
        {p.about?.map((t, i) => <p key={i}>{t}</p>)}
      </Reveal>
    </Section>
  )
}

export const Skills = () => {
  const skills = useData('skills', d.skills)
  return (
  <Section id="skills" label="02 / Skills" title="Tools I work with">
    <div className="grid gap-4 sm:grid-cols-2">
      {skills.map((g, i) => (
        <Reveal key={g.group} i={i}>
          <div className="h-full rounded-xl border border-line bg-panel p-6">
            <h3 className="font-medium text-white">{g.group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">{g.items.map((s) => <Tag key={s}>{s}</Tag>)}</div>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
)}

export const Services = () => {
  const services = useData('services', d.services)
  return (
  <Section id="services" label="03 / Services" title="What I can do for you">
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => {
        const Icon = icons[s.icon] || Layers
        return (
          <Reveal key={s.title} i={i}>
            <motion.div whileHover={{ y: -4 }} className="h-full rounded-xl border border-line bg-panel p-6 transition-colors hover:border-zinc-600">
              <Icon className="text-accent" size={22} />
              <h3 className="mt-4 font-medium text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{s.text}</p>
            </motion.div>
          </Reveal>
        )
      })}
    </div>
  </Section>
)}

export const Projects = () => {
  const projects = useData('projects', d.projects)
  return (
  <Section id="projects" label="04 / Projects" title="Selected work">
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((p, i) => (
        <Reveal key={p.title} i={i}>
          <motion.article whileHover={{ y: -6 }} className="group h-full rounded-xl border border-line bg-panel p-7 transition-colors hover:border-zinc-600">
            <div className="flex items-start justify-between">
              <h3 className="text-xl font-semibold text-white">{p.title}</h3>
              <div className="flex gap-3 text-zinc-500">
                {p.repo && <a href={p.repo} aria-label="Source" className="hover:text-white"><Github size={18} /></a>}
                {p.link && <a href={p.link} aria-label="Live" className="hover:text-white"><ArrowUpRight size={18} /></a>}
              </div>
            </div>
            <p className="mt-3 text-zinc-400">{p.text}</p>
            <div className="mt-6 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </motion.article>
        </Reveal>
      ))}
    </div>
  </Section>
)}

export const Experience = () => {
  const experience = useData('experience', d.experience)
  return (
  <Section id="experience" label="05 / Experience" title="Where I've worked">
    <div className="space-y-8 border-l border-line pl-8">
      {experience.map((e, i) => (
        <Reveal key={e.role + e.period} i={i} className="relative">
          <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
          <p className="font-mono text-xs text-zinc-500">{e.period}</p>
          <h3 className="mt-1 font-medium text-white">{e.role} · {e.org}</h3>
          <p className="mt-2 max-w-2xl text-zinc-400">{e.text}</p>
        </Reveal>
      ))}
    </div>
  </Section>
)}

export const Contact = () => {
  const p = useData('profile', d.profile)
  const dispatch = useDispatch()
  const { status: st, error: apiError, details } = useSelector((s) => s.contact)
  const formik = useFormik({
    initialValues: { name: '', email: '', message: '' },
    validate: (v) => {
      const e = {}
      const name = v.name.trim(), email = v.email.trim(), msg = v.message.trim()
      if (!name) e.name = 'Name is required'
      else if (name.length < 2) e.name = 'Name must be at least 2 characters'
      else if (name.length > LIMITS.name) e.name = `Name must be at most ${LIMITS.name} characters`
      if (!email) e.email = 'Email is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = 'Enter a valid email address'
      else if (email.length > LIMITS.email) e.email = `Email must be at most ${LIMITS.email} characters`
      if (!msg) e.message = 'Message is required'
      else if (msg.length < 10) e.message = 'Message must be at least 10 characters'
      else if (msg.length > LIMITS.message) e.message = `Message must be at most ${LIMITS.message} characters`
      return e
    },
    onSubmit: async (v, { resetForm }) => {
      const r = await dispatch(sendContact({ name: v.name.trim(), email: v.email.trim(), message: v.message.trim() }))
      if (sendContact.fulfilled.match(r)) resetForm()
    },
  })
  const fieldErr = (n) => (formik.touched[n] && formik.errors[n]) || details.find((d) => d.field === n)?.message
  const input = (n) => `w-full rounded-md border bg-panel px-3 py-2.5 text-sm text-white outline-none transition focus:border-zinc-500 ${fieldErr(n) ? 'border-red-500/70' : 'border-line'}`
  const sending = formik.isSubmitting
  return (
    <Section id="contact" label="06 / Contact" title="Let's work together">
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal>
          <p className="max-w-md text-lg text-zinc-400">Have a project in mind or want to talk? Send a message or email me directly.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={`mailto:${p.email}`} className="inline-flex w-full min-w-0 items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-zinc-200 sm:w-auto">
              <Mail size={16} className="shrink-0" /> <span className="min-w-0 break-all">{p.email}</span>
            </a>
            {p.phone && (
              <a href={`tel:${p.phone.replace(/[^\d+]/g, '')}`} className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-line px-5 py-3 text-sm font-medium text-white transition hover:border-zinc-500 sm:w-auto">
                <Phone size={16} className="shrink-0" /> {p.phone}
              </a>
            )}
          </div>
        </Reveal>
        <Reveal i={1}>
          <form onSubmit={formik.handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium text-zinc-400">Name <span className="text-accent">*</span></label>
              <input id="c-name" name="name" maxLength={LIMITS.name} autoComplete="name" className={input('name')} placeholder="Your name" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} />
              {fieldErr('name') && <p className="mt-1 text-xs text-red-400">{fieldErr('name')}</p>}
            </div>
            <div>
              <label htmlFor="c-email" className="mb-1.5 block text-xs font-medium text-zinc-400">Email <span className="text-accent">*</span></label>
              <input id="c-email" name="email" type="email" maxLength={LIMITS.email} autoComplete="email" className={input('email')} placeholder="you@example.com" value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} />
              {fieldErr('email') && <p className="mt-1 text-xs text-red-400">{fieldErr('email')}</p>}
            </div>
            <div>
              <label htmlFor="c-msg" className="mb-1.5 block text-xs font-medium text-zinc-400">Message <span className="text-accent">*</span></label>
              <textarea id="c-msg" name="message" rows={5} maxLength={LIMITS.message} className={`${input('message')} resize-none`} placeholder="Tell me about your project…" value={formik.values.message} onChange={formik.handleChange} onBlur={formik.handleBlur} />
              <div className="mt-1 flex justify-between gap-3 text-xs">
                <span className="text-red-400">{fieldErr('message')}</span>
                <span className="ml-auto font-mono text-zinc-600">{formik.values.message.length}/{LIMITS.message}</span>
              </div>
            </div>
            <button disabled={sending} className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200 disabled:opacity-50">
              {sending ? 'Sending…' : 'Send message'}
            </button>
            {st === 'done' && !formik.dirty && <p className="text-sm text-emerald-500">Message sent. Thank you, I'll get back to you soon!</p>}
            {st === 'error' && !details.length && <p className="text-sm text-red-400">{apiError || 'Could not send. Please email me directly.'}</p>}
          </form>
        </Reveal>
      </div>
    </Section>
  )
}

export const Footer = () => {
  const profile = useData('profile', d.profile)
  return (
  <footer className="border-t border-line py-8 text-center font-mono text-xs text-zinc-600">
    © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind & Framer Motion.
    <Link to="/admin" className="ml-3 inline-flex items-center gap-1 text-zinc-500 transition hover:text-white"><Lock size={11} /> Admin</Link>
  </footer>
)}
