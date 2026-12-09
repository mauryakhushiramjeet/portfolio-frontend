import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPublic, updateProfile, removeProfileImage } from '../store/thunks'
import { profile as fallback } from '../data'
import { useFormik } from 'formik'
import { profileFields, toForm, toBody, makeValidate } from './config'
import { Field, useToast, btnPrimary, btnGhost, Spinner, detailMap } from './ui'

export default function ProfileEditor() {
  const dispatch = useDispatch()
  const toast = useToast()
  const { data, status } = useSelector((s) => s.content.profile)
  const [errs, setErrs] = useState({})
  const formik = useFormik({
    initialValues: toForm(profileFields, data || fallback),
    enableReinitialize: true,
    validate: makeValidate(profileFields),
    onSubmit: async (values, { setSubmitting }) => {
      setErrs({})
      const body = toBody(profileFields, values)
      const file = values.image instanceof File ? values.image : null
      const removed = !file && !values.image && !!(data || fallback).image
      if (removed) {
        const d = await dispatch(removeProfileImage())
        if (d.error) { setSubmitting(false); return toast(d.payload?.message || 'Could not remove photo', 'err') }
      }
      const r = await dispatch(updateProfile({ body, file, removed }))
      setSubmitting(false)
      if (r.error) { setErrs(detailMap(r.payload?.details)); return toast(r.payload?.message || 'Failed', 'err') }
      toast('Profile saved')
    },
  })
  const busy = formik.isSubmitting
  useEffect(() => { dispatch(fetchPublic('profile')) }, [dispatch])
  if (status !== 'done' && status !== 'failed') return <div className="flex justify-center py-20 text-zinc-500"><Spinner size={22} /></div>

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-white">Profile</h1>
      <p className="mt-1 text-sm text-zinc-500">Shown in the hero, about and contact sections.</p>
      <div className="mt-8 space-y-5 rounded-xl border border-line bg-panel p-6">
        {profileFields.map((f) => <Field key={f.name} f={f} formik={formik} serverError={errs[f.name]} />)}
      </div>
      <AnimatePresence>
        {formik.dirty && (
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
            className="sticky bottom-4 z-10 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-panel/95 px-4 py-3 shadow-2xl backdrop-blur">
            <p className="flex items-center gap-2 text-sm text-zinc-300"><span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" /> You have unsaved changes</p>
            <div className="flex gap-2">
              <button type="button" disabled={busy} onClick={() => { formik.resetForm(); setErrs({}) }} className={btnGhost}><RotateCcw size={14} /> Discard</button>
              <button disabled={busy} className={btnPrimary}>{busy ? <Spinner /> : 'Save changes'}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}
