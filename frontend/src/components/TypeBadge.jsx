export default function TypeBadge({ type, resolved }) {
  const lost = type === 'LOST'
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-2">
      <span className={`size-2 rounded-full ${resolved ? 'bg-ink-3' : lost ? 'bg-lost' : 'bg-accent'}`} />
      {lost ? 'Lost' : 'Found'}
      {resolved && <span className="text-ink-3">· Resolved</span>}
    </span>
  )
}
