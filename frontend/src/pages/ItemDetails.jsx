import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Calendar, CheckCircle2, Mail, MapPin, Phone, User } from 'lucide-react'
import ItemImage from '../components/ItemImage.jsx'
import TypeBadge from '../components/TypeBadge.jsx'
import Spinner from '../components/Spinner.jsx'
import ErrorState from '../components/ErrorState.jsx'
import useAsync from '../hooks/useAsync.js'
import { useToast } from '../hooks/toastContext.js'
import { errorMessage, itemService } from '../services/itemService.js'
import { contactHref, formatDate, isEmail } from '../utils/format.js'

function Row({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-3">
      <Icon size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-ink-3" />
      <div>
        <dt className="text-sm text-ink-3">{label}</dt>
        <dd className="tabular-nums">{children}</dd>
      </div>
    </div>
  )
}

export default function ItemDetails() {
  const { id } = useParams()
  const notify = useToast()
  const { data: loaded, loading, error, reload } = useAsync(() => itemService.get(id), [id])
  const [updated, setUpdated] = useState(null)
  const [busy, setBusy] = useState(false)

  const item = updated && updated.id === id ? updated : loaded

  if (loading) return <Spinner />
  if (error) return <ErrorState message={error} onRetry={reload} />

  const lost = item.type === 'LOST'
  const resolved = item.status === 'RESOLVED'
  const email = isEmail(item.contact)

  const resolve = async () => {
    const ok = window.confirm('Mark this item as resolved? It will be removed from the active listings.')
    if (!ok) return
    setBusy(true)
    try {
      setUpdated(await itemService.resolve(item.id))
      notify('Marked as resolved')
    } catch (e) {
      notify(errorMessage(e), 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <Link to={lost ? '/lost' : '/found'} className="inline-flex items-center gap-1.5 text-sm text-ink-2 transition-colors hover:text-ink">
        <ArrowLeft size={16} strokeWidth={1.5} /> {lost ? 'Lost items' : 'Found items'}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <ItemImage item={item} iconSize={48} className="aspect-[4/3] w-full rounded-2xl border border-line" />

        <div>
          <TypeBadge type={item.type} resolved={resolved} />
          <h1 className="mt-2 text-3xl font-medium tracking-tight">{item.itemName}</h1>
          <p className="mt-1 text-sm text-ink-3">{item.category}</p>
          <p className="mt-4 whitespace-pre-line text-ink-2">{item.description}</p>

          <dl className="mt-6 space-y-4 rounded-2xl border border-line bg-surface p-5">
            <Row icon={MapPin} label={lost ? 'Lost at' : 'Found at'}>{item.location}</Row>
            <Row icon={Calendar} label={lost ? 'Date lost' : 'Date found'}>{formatDate(item.date)}</Row>
            <Row icon={Calendar} label="Reported on">{formatDate(item.createdAt)}</Row>
            <Row icon={User} label="Contact name">{item.contactName}</Row>
            <Row icon={email ? Mail : Phone} label={email ? 'Email' : 'Phone'}>{item.contact}</Row>
          </dl>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={contactHref(item.contact)} className="btn btn-primary">
              {email ? <Mail size={16} strokeWidth={1.5} /> : <Phone size={16} strokeWidth={1.5} />}
              {email ? 'Send email' : 'Call now'}
            </a>
            {!resolved && (
              <button className="btn btn-secondary" onClick={resolve} disabled={busy}>
                <CheckCircle2 size={16} strokeWidth={1.5} />
                {lost ? 'Mark as recovered' : 'Mark as returned'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
