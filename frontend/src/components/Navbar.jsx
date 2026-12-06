import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Tag, X } from 'lucide-react'

const links = [
  { to: '/lost', label: 'Lost items' },
  { to: '/found', label: 'Found items' },
]

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm transition-colors ${isActive ? 'bg-sunken text-ink' : 'text-ink-2 hover:text-ink'}`

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="border-b border-line bg-page">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-medium" onClick={() => setOpen(false)}>
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-white">
            <Tag size={16} strokeWidth={1.5} />
          </span>
          Campus Lost &amp; Found
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>
          ))}
          <Link to="/report/lost" className="btn btn-secondary ml-2">Report lost</Link>
          <Link to="/report/found" className="btn btn-primary">Report found</Link>
        </nav>

        <button className="grid size-10 place-items-center rounded-lg text-ink-2 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line px-4 py-3 md:hidden" onClick={() => setOpen(false)}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link to="/report/lost" className="btn btn-secondary">Report lost</Link>
            <Link to="/report/found" className="btn btn-primary">Report found</Link>
          </div>
        </nav>
      )}
    </header>
  )
}
