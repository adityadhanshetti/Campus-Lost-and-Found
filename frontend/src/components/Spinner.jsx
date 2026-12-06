import { Loader2 } from 'lucide-react'

export default function Spinner({ label = 'Loading' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-ink-3" role="status">
      <Loader2 size={18} strokeWidth={1.5} className="animate-spin" />
      <span className="text-sm">{label}</span>
    </div>
  )
}
