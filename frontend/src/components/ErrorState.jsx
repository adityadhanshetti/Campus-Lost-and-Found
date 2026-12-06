import { CircleAlert } from 'lucide-react'

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-line bg-surface px-6 py-16 text-center">
      <CircleAlert size={28} strokeWidth={1.5} className="text-danger" />
      <h3 className="mt-3 font-medium">Could not load items</h3>
      <p className="mt-1 max-w-sm text-sm text-ink-2">{message}</p>
      {onRetry && <button className="btn btn-secondary mt-5" onClick={onRetry}>Try again</button>}
    </div>
  )
}
