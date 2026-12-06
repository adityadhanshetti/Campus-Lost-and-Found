import { CATEGORIES } from '../utils/constants.js'

export default function CategoryFilter({ value, onChange }) {
  return (
    <select className="field sm:w-48" value={value} onChange={(e) => onChange(e.target.value)} aria-label="Filter by category">
      <option value="">All categories</option>
      {CATEGORIES.map((c) => (
        <option key={c} value={c}>{c}</option>
      ))}
    </select>
  )
}
