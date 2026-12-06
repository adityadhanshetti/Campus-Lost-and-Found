import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>Campus Lost &amp; Found</p>
        <div className="flex gap-4">
          <Link to="/lost" className="transition-colors hover:text-ink">Lost items</Link>
          <Link to="/found" className="transition-colors hover:text-ink">Found items</Link>
        </div>
      </div>
    </footer>
  )
}
