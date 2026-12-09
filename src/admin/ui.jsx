import { createContext, useCallback, useContext, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useEffect, useMemo } from 'react'
import { CheckCircle2, AlertCircle, X, Loader2, Upload, Trash2 } from 'lucide-react'
import Avatar from '../components/Avatar'
import { compressImage } from './image'

const ToastCtx = createContext(() => {})
export const useToast = () => useContext(ToastCtx)

export function ToastProvider({ children }) {
  const [t, setT] = useState(null)
  const show = useCallback((message, type = 'ok') => { setT({ message, type, k: Date.now() }); setTimeout(() => setT(null), 3500) }, [])
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className="pointer-events-none fixed bottom-6 right-6 z-[100]">
        <AnimatePresence>
          {t && (
            <motion.div key={t.k} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
              className="pointer-events-auto flex items-center gap-2 rounded-lg border border-line bg-panel px-4 py-3 text-sm text-white shadow-2xl">
              {t.type === 'ok' ? <CheckCircle2 size={16} className="text-emerald-400" /> : <AlertCircle size={16} className="text-red-400" />}
              {t.message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  )
}

export const inputCls = 'w-full rounded-lg border border-line bg-ink px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20'
export const btnPrimary = 'inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50'
export const btnGhost = 'inline-flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm text-zinc-300 transition hover:border-zinc-600 hover:text-white'

export const Spinner = ({ size = 16 }) => <Loader2 size={size} className="animate-spin" />

function ImageField({ f, value, onChange, error, name }) {
  const ref = useRef(null)
  const [err, setErr] = useState('')
  // a newly chosen File is previewed through a temporary blob: URL; saved images are plain URLs
  const preview = useMemo(() => (value instanceof File ? URL.createObjectURL(value) : value), [value])
  useEffect(() => () => { if (preview?.startsWith?.('blob:')) URL.revokeObjectURL(preview) }, [preview])
  const pick = async (e) => {
    const file = e.target.files?.[0]; e.target.value = ''
    if (!file) return
    try { setErr(''); onChange(await compressImage(file)) } catch (x) { setErr(x.message) }
  }
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-zinc-400">{f.label}</p>
      <div className="flex flex-wrap items-center gap-5 rounded-lg border border-line bg-ink p-4">
        <Avatar src={preview} name={name} className="h-20 w-20 shrink-0 text-xl" />
        <div className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => ref.current.click()} className={btnGhost}><Upload size={15} /> {value ? 'Change photo' : 'Upload photo'}</button>
            {value && <button type="button" onClick={() => onChange('')} className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-zinc-500 hover:text-red-400"><Trash2 size={15} /> Remove</button>}
          </div>
          <p className="mt-2 text-xs text-zinc-600">JPG, PNG or WebP. Auto-cropped to a square and compressed.</p>
          {(err || error) && <p className="mt-1 text-xs text-red-400">{err || error}</p>}
        </div>
        <input ref={ref} type="file" accept="image/*" hidden onChange={pick} />
      </div>
    </div>
  )
}

export function Field({ f, formik, serverError }) {
  const value = formik.values[f.name]
  const error = (formik.touched[f.name] && formik.errors[f.name]) || serverError
  const onChange = (v) => formik.setFieldValue(f.name, v)
  if (f.type === 'image') return <ImageField f={f} value={value} onChange={onChange} error={error} name={formik.values.name} />
  const common = {
    id: f.name, name: f.name, placeholder: f.placeholder, maxLength: f.maxLength, value, onBlur: formik.handleBlur, onChange: (e) => onChange(e.target.value),
    className: `${inputCls} ${error ? '!border-red-500/70 focus:!ring-red-500/20' : ''}`,
  }
  return (
    <div>
      {f.type !== 'boolean' && (
        <label htmlFor={f.name} className="mb-1.5 block text-xs font-medium text-zinc-400">
          {f.label}{f.required && <span className="text-accent"> *</span>}
        </label>
      )}
      {f.type === 'textarea' && <textarea rows={3} {...common} className={`${common.className} resize-none`} />}
      {f.type === 'paragraphs' && <textarea rows={6} {...common} className={`${common.className} resize-none`} />}
      {f.type === 'select' && <select {...common}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>}
      {f.type === 'boolean' && (
        <label className="flex cursor-pointer items-center justify-between rounded-lg border border-line bg-ink px-3.5 py-3">
          <span className="text-sm text-zinc-300">{f.label}</span>
          <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-indigo-500" />
        </label>
      )}
      {!['textarea', 'paragraphs', 'select', 'boolean'].includes(f.type) && (
        <input {...common} type={f.type === 'list' ? 'text' : f.type} step={f.step} />
      )}
      {f.hint && !error && <p className="mt-1 text-xs text-zinc-600">{f.hint}</p>}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  )
}

export const Modal = ({ title, onClose, children }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:items-center" onMouseDown={onClose}>
    <motion.div initial={{ scale: 0.96, y: 12 }} animate={{ scale: 1, y: 0 }} onMouseDown={(e) => e.stopPropagation()}
      className="w-full max-w-lg rounded-2xl border border-line bg-panel p-6 shadow-2xl">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <button onClick={onClose} className="rounded-md p-1 text-zinc-500 hover:bg-white/5 hover:text-white" aria-label="Close"><X size={18} /></button>
      </div>
      {children}
    </motion.div>
  </motion.div>
)

// map API validation details [{field,message}] -> {field: message}
export const detailMap = (d = []) => Object.fromEntries(d.map((x) => [x.field, x.message]))
