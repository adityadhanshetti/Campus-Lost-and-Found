import { Link } from 'react-router-dom'
import { Calendar, MapPin } from 'lucide-react'
import ItemImage from './ItemImage.jsx'
import TypeBadge from './TypeBadge.jsx'
import { formatDate } from '../utils/format.js'

export default function ItemCard({ item }) {
  return (
    <Link to={`/items/${item.id}`} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-ink/25">
      <ItemImage item={item} className="aspect-[4/3] w-full" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <TypeBadge type={item.type} resolved={item.status === 'RESOLVED'} />
          <span className="text-xs text-ink-3">{item.category}</span>
        </div>
        <h3 className="font-medium leading-snug">{item.itemName}</h3>
        <p className="line-clamp-2 text-sm text-ink-2">{item.description}</p>
        <div className="mt-auto flex flex-col gap-1 pt-2 text-xs text-ink-3">
          <span className="flex items-center gap-1.5"><MapPin size={14} strokeWidth={1.5} className="shrink-0" />{item.location}</span>
          <span className="flex items-center gap-1.5 tabular-nums"><Calendar size={14} strokeWidth={1.5} className="shrink-0" />{formatDate(item.date)}</span>
        </div>
      </div>
    </Link>
  )
}
