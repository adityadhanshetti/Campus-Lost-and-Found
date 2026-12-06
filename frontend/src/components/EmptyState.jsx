import { SearchX } from 'lucide-react'

export default function EmptyState({ title, text, action }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-ink/20 px-6 py-16 text-center">
      <SearchX size={28} strokeWidth={1.5} className="text-ink-3" />
      <h3 className="mt-3 font-medium">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-ink-2">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
