import { Wrench, Briefcase, FolderGit2, History, Layers } from 'lucide-react'

// type: text | textarea | number | list (comma separated) | select | url
export const resources = {
  skills: {
    label: 'Skills', singular: 'Skill', icon: Wrench, titleKey: 'group',
    fields: [
      { name: 'group', label: 'Group name', type: 'text', required: true, placeholder: 'Frontend' },
      { name: 'items', label: 'Skills', type: 'list', required: true, placeholder: 'React, Next.js, TypeScript', hint: 'Separate with commas' },
      { name: 'order', label: 'Order', type: 'number', hint: 'Lower shows first' },
    ],
    subtitle: (x) => x.items?.join(' · '),
  },
  services: {
    label: 'Services', singular: 'Service', icon: Layers, titleKey: 'title',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Description', type: 'textarea', required: true },
      { name: 'icon', label: 'Icon', type: 'select', required: true, options: ['layers', 'card', 'radio', 'cpu'] },
      { name: 'order', label: 'Order', type: 'number' },
    ],
    subtitle: (x) => x.text,
  },
  projects: {
    label: 'Projects', singular: 'Project', icon: FolderGit2, titleKey: 'title',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'text', label: 'Description', type: 'textarea', required: true },
      { name: 'tags', label: 'Tags', type: 'list', required: true, placeholder: 'Stripe, Prisma', hint: 'Separate with commas' },
      { name: 'link', label: 'Live link', type: 'url', placeholder: 'https://…' },
      { name: 'repo', label: 'Repository', type: 'url', placeholder: 'https://github.com/…' },
      { name: 'order', label: 'Order', type: 'number' },
    ],
    subtitle: (x) => x.text,
  },
  experience: {
    label: 'Experience', singular: 'Experience', icon: Briefcase, titleKey: 'role',
    fields: [
      { name: 'role', label: 'Role', type: 'text', required: true },
      { name: 'org', label: 'Company', type: 'text', required: true },
      { name: 'period', label: 'Period', type: 'text', required: true, placeholder: '2025 — Present' },
      { name: 'text', label: 'What you did', type: 'textarea', required: true },
      { name: 'order', label: 'Order', type: 'number' },
    ],
    subtitle: (x) => `${x.org} · ${x.period}`,
  },
}
export const historyIcon = History

export const profileFields = [
  { name: 'image', label: 'Profile photo', type: 'image' },
  { name: 'name', label: 'Full name', type: 'text', required: true },
  { name: 'role', label: 'Role', type: 'text', required: true },
  { name: 'tagline', label: 'Tagline', type: 'textarea', required: true },
  { name: 'about', label: 'About', type: 'paragraphs', required: true, hint: 'Separate paragraphs with a blank line' },
  { name: 'experienceYears', label: 'Years of experience', type: 'number', required: true, step: '0.1' },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone number', type: 'tel', placeholder: '+91 98765 43210', maxLength: 30 },
  { name: 'github', label: 'GitHub URL', type: 'url', required: true },
  { name: 'linkedin', label: 'LinkedIn URL', type: 'url', required: true },
  { name: 'available', label: 'Available for new projects', type: 'boolean' },
]

// form <-> api conversion
export const toForm = (fields, item) =>
  Object.fromEntries(fields.map((f) => {
    const v = (item || {})[f.name]
    if (f.type === 'list') return [f.name, (v || []).join(', ')]
    if (f.type === 'paragraphs') return [f.name, (v || []).join('\n\n')]
    if (f.type === 'boolean') return [f.name, !!v]
    if (f.type === 'select') return [f.name, v ?? f.options[0]]
    return [f.name, v ?? '']
  }))

export const toBody = (fields, form) =>
  Object.fromEntries(fields.flatMap((f) => {
    const v = form[f.name]
    if (f.type === 'list') return [[f.name, v.split(',').map((s) => s.trim()).filter(Boolean)]]
    if (f.type === 'paragraphs') return [[f.name, v.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean)]]
    if (f.type === 'image') return [] // photo is sent as a file / removed via its own call
    if (f.type === 'number') return v === '' ? (f.required ? [[f.name, 0]] : []) : [[f.name, Number(v)]]
    return [[f.name, v]]
  }))

// formik validate fn built from field config
export const makeValidate = (fields) => (values) => {
  const errors = {}
  for (const f of fields) {
    const v = values[f.name]
    if (f.type === 'boolean') continue
    const str = String(v ?? '').trim()
    if (f.required && !str) { errors[f.name] = `${f.label} is required`; continue }
    if (!str) continue
    if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(str)) errors[f.name] = 'Enter a valid email address'
    else if (f.type === 'tel' && !/^[+\d][\d\s().-]{5,29}$/.test(str)) errors[f.name] = 'Enter a valid phone number'
    else if (f.type === 'url' && !/^https?:\/\/\S+\.\S+/.test(str)) errors[f.name] = 'Enter a valid URL starting with http(s)://'
    else if (f.type === 'number' && Number.isNaN(Number(str))) errors[f.name] = 'Enter a valid number'
  }
  return errors
}
