import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder = 'Search by name' }) {
  return (
    <div className="relative flex-1">
      <Search size={16} strokeWidth={1.5} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3" />
      <input
        type="search"
        className="field pl-9"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search items"
      />
    </div>
  )
}
