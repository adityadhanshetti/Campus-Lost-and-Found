import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ImagePlus, X } from 'lucide-react'
import { CATEGORIES } from '../utils/constants.js'
import { isEmail, isPhone, todayISO } from '../utils/format.js'
import { errorMessage, itemService } from '../services/itemService.js'
import { useToast } from '../hooks/toastContext.js'

const MAX_IMAGE = 5 * 1024 * 1024
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

const empty = { itemName: '', description: '', category: '', location: '', date: '', contactName: '', contact: '' }

function validate(v) {
  const e = {}
  if (!v.itemName.trim()) e.itemName = 'Enter the item name'
  if (!v.description.trim()) e.description = 'Add a short description'
  if (!v.category) e.category = 'Choose a category'
  if (!v.location.trim()) e.location = 'Enter a location'
  if (!v.date) e.date = 'Pick a date'
  else if (v.date > todayISO()) e.date = 'Date cannot be in the future'
  if (!v.contactName.trim()) e.contactName = 'Enter your name'
  if (!v.contact.trim()) e.contact = 'Enter an email or phone number'
  else if (!isEmail(v.contact) && !isPhone(v.contact)) e.contact = 'Enter a valid email or phone number'
  return e
}

function Field({ label, error, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-sm text-danger">{error}</span> : hint && <span className="mt-1 block text-sm text-ink-3">{hint}</span>}
    </label>
  )
}

/** Shared report form. `type` is LOST or FOUND. */
export default function ItemForm({ type }) {
  const lost = type === 'LOST'
  const navigate = useNavigate()
  const notify = useToast()
  const fileInput = useRef(null)

  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview])

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const pickImage = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (!IMAGE_TYPES.includes(file.type)) {
      notify('Choose a JPG, PNG, WEBP or GIF image', 'error')
    } else if (file.size > MAX_IMAGE) {
      notify('Image must be 5 MB or smaller', 'error')
    } else {
      setImage(file)
      setPreview(URL.createObjectURL(file))
    }
    e.target.value = ''
  }

  const clearImage = () => {
    setImage(null)
    setPreview(null)
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.querySelector('[aria-invalid="true"]')?.focus()
      return
    }
    const body = new FormData()
    Object.entries(values).forEach(([k, v]) => body.append(k, v.trim()))
    body.append('type', type)
    if (image) body.append('image', image)

    setSubmitting(true)
    try {
      const item = await itemService.create(body)
      notify(lost ? 'Lost item reported' : 'Found item reported')
      navigate(`/items/${item.id}`)
    } catch (err) {
      notify(errorMessage(err), 'error')
      setSubmitting(false)
    }
  }

  const bad = (name) => (errors[name] ? { 'aria-invalid': true } : {})

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-medium tracking-tight">{lost ? 'Report a lost item' : 'Report a found item'}</h1>
      <p className="mt-1 text-ink-2">
        {lost ? 'Tell us what you lost and how people can reach you.' : 'Tell us what you found and how the owner can reach you.'}
      </p>

      <form onSubmit={submit} noValidate className="mt-8 space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-8">
        <Field label="Item name" error={errors.itemName}>
          <input className="field" value={values.itemName} onChange={set('itemName')} maxLength={100} placeholder="Black leather wallet" {...bad('itemName')} />
        </Field>

        <Field label="Description" error={errors.description}>
          <textarea className="field" rows={4} value={values.description} onChange={set('description')} maxLength={1000} placeholder="Colour, brand, marks, anything that identifies it" {...bad('description')} />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Category" error={errors.category}>
            <select className="field" value={values.category} onChange={set('category')} {...bad('category')}>
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label={lost ? 'Date lost' : 'Date found'} error={errors.date}>
            <input type="date" className="field" max={todayISO()} value={values.date} onChange={set('date')} {...bad('date')} />
          </Field>
        </div>

        <Field label={lost ? 'Where did you lose it?' : 'Where did you find it?'} error={errors.location}>
          <input className="field" value={values.location} onChange={set('location')} maxLength={150} placeholder="College library, second floor" {...bad('location')} />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" error={errors.contactName}>
            <input className="field" value={values.contactName} onChange={set('contactName')} maxLength={100} autoComplete="name" {...bad('contactName')} />
          </Field>
          <Field label="Email or phone" error={errors.contact}>
            <input className="field" value={values.contact} onChange={set('contact')} maxLength={120} autoComplete="email" placeholder="name@college.edu" {...bad('contact')} />
          </Field>
        </div>

        <div>
          <span className="mb-1.5 block text-sm font-medium">Photo <span className="font-normal text-ink-3">(optional)</span></span>
          {preview ? (
            <div className="relative w-fit">
              <img src={preview} alt="Selected item" className="h-40 rounded-xl border border-line object-cover" />
              <button type="button" onClick={clearImage} aria-label="Remove image" className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-ink/80 text-white transition-colors hover:bg-ink">
                <X size={14} strokeWidth={1.5} />
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => fileInput.current.click()} className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-ink/25 py-8 text-sm text-ink-2 transition-colors hover:bg-sunken">
              <ImagePlus size={18} strokeWidth={1.5} /> Add a photo
            </button>
          )}
          <input ref={fileInput} type="file" accept={IMAGE_TYPES.join(',')} onChange={pickImage} className="hidden" />
          <span className="mt-1 block text-sm text-ink-3">JPG, PNG, WEBP or GIF, up to 5 MB</span>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? 'Submitting' : 'Submit report'}</button>
        </div>
      </form>
    </div>
  )
}
