import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Pencil, Trash2, Inbox } from 'lucide-react'
import { fetchAdminList, createItem, updateItem, deleteItem } from '../store/thunks'
import { useFormik } from 'formik'
import { resources, toForm, toBody, makeValidate } from './config'
import { Modal, Field, useToast, btnPrimary, btnGhost, Spinner, detailMap } from './ui'

function ItemForm({ resource, item, onClose }) {
  const cfg = resources[resource]
  const dispatch = useDispatch()
  const toast = useToast()
  const [errs, setErrs] = useState({})
  const formik = useFormik({
    initialValues: toForm(cfg.fields, item),
    validate: makeValidate(cfg.fields),
    onSubmit: async (values, { setSubmitting }) => {
      setErrs({})
      const body = toBody(cfg.fields, values) // PUT needs the full item
      const r = await dispatch(item ? updateItem({ resource, id: item.id, body }) : createItem({ resource, body }))
      setSubmitting(false)
      if (r.error) { setErrs(detailMap(r.payload?.details)); toast(r.payload?.message || 'Failed', 'err'); return }
      toast(item ? `${cfg.singular} updated` : `${cfg.singular} added`); onClose()
    },
  })
  const busy = formik.isSubmitting
  return (
    <form onSubmit={formik.handleSubmit} noValidate className="space-y-4">
      {cfg.fields.map((f) => <Field key={f.name} f={f} formik={formik} serverError={errs[f.name]} />)}
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onClose} className={btnGhost}>Cancel</button>
        <button disabled={busy || (!!item && !formik.dirty)} className={btnPrimary}>{busy ? <Spinner /> : item ? 'Save changes' : `Add ${cfg.singular.toLowerCase()}`}</button>
      </div>
    </form>
  )
}

export default function ResourceManager({ resource }) {
  const cfg = resources[resource]
  const dispatch = useDispatch()
  const toast = useToast()
  const { lists, loading } = useSelector((s) => s.admin)
  const items = lists[resource]
  const [editing, setEditing] = useState(null) // null | 'new' | item
  const [confirm, setConfirm] = useState(null)
  useEffect(() => { dispatch(fetchAdminList(resource)) }, [dispatch, resource])

  const remove = async (it) => {
    const r = await dispatch(deleteItem({ resource, id: it.id }))
    setConfirm(null)
    toast(r.error ? r.payload?.message || 'Delete failed' : `${cfg.singular} deleted`, r.error ? 'err' : 'ok')
  }
  const Icon = cfg.icon
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">{cfg.label}</h1>
          <p className="mt-1 text-sm text-zinc-500">{items.length} {items.length === 1 ? 'entry' : 'entries'} · lower order shows first</p>
        </div>
        <button onClick={() => setEditing('new')} className={btnPrimary}><Plus size={16} /> Add {cfg.singular.toLowerCase()}</button>
      </div>

      <div className="mt-8 space-y-3">
        {loading && !items.length && <div className="flex justify-center py-16 text-zinc-500"><Spinner size={22} /></div>}
        {!loading && !items.length && (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-line py-16 text-zinc-500">
            <Inbox size={28} /><p className="mt-3 text-sm">No {cfg.label.toLowerCase()} yet</p>
            <button onClick={() => setEditing('new')} className={`${btnGhost} mt-4`}><Plus size={15} /> Add the first one</button>
          </div>
        )}
        <AnimatePresence initial={false}>
          {[...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).map((it) => (
            <motion.div key={it.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }}
              className="group flex items-start gap-4 rounded-xl border border-line bg-panel p-4 transition hover:border-zinc-600">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent"><Icon size={18} /></div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-medium text-white">{it[cfg.titleKey]}</h3>
                  <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">#{it.order ?? 0}</span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-zinc-500">{cfg.subtitle(it)}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setEditing(it)} aria-label="Edit" className="rounded-md p-2 text-zinc-500 hover:bg-white/5 hover:text-white"><Pencil size={16} /></button>
                <button onClick={() => setConfirm(it)} aria-label="Delete" className="rounded-md p-2 text-zinc-500 hover:bg-red-500/10 hover:text-red-400"><Trash2 size={16} /></button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {editing && (
          <Modal title={editing === 'new' ? `Add ${cfg.singular.toLowerCase()}` : `Edit ${cfg.singular.toLowerCase()}`} onClose={() => setEditing(null)}>
            <ItemForm resource={resource} item={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />
          </Modal>
        )}
        {confirm && (
          <Modal title="Delete this item?" onClose={() => setConfirm(null)}>
            <p className="text-sm text-zinc-400">“{confirm[cfg.titleKey]}” will be permanently removed.</p>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setConfirm(null)} className={btnGhost}>Cancel</button>
              <button onClick={() => remove(confirm)} className="rounded-lg bg-red-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-600">Delete</button>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}
