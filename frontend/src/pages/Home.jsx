import { Link } from 'react-router-dom'
import { ArrowRight, Search, PackageCheck } from 'lucide-react'
import ItemGrid from '../components/ItemGrid.jsx'
import Spinner from '../components/Spinner.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import useAsync from '../hooks/useAsync.js'
import { itemService } from '../services/itemService.js'

function CountTile({ to, icon: Icon, label, count, dot }) {
  return (
    <Link to={to} className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-ink/25">
      <span className="grid size-11 place-items-center rounded-xl bg-sunken text-ink-2"><Icon size={20} strokeWidth={1.5} /></span>
      <span className="flex-1">
        <span className="flex items-center gap-2 font-medium"><span className={`size-2 rounded-full ${dot}`} />{label}</span>
        <span className="text-sm tabular-nums text-ink-2">{count === null ? ' ' : `${count} active`}</span>
      </span>
      <ArrowRight size={18} strokeWidth={1.5} className="text-ink-3 transition-colors group-hover:text-ink" />
    </Link>
  )
}

export default function Home() {
  const { data, loading, error, reload } = useAsync(() => itemService.list(), [])

  const lostCount = data ? data.filter((i) => i.type === 'LOST').length : null
  const foundCount = data ? data.filter((i) => i.type === 'FOUND').length : null

  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 py-4 lg:grid-cols-[1.2fr_1fr] lg:py-10">
        <div>
          <h1 className="max-w-xl text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
            Lost something on campus? Found something?
          </h1>
          <p className="mt-5 max-w-lg text-lg text-ink-2">
            Campus Lost &amp; Found connects students and staff with their missing belongings. Post what you lost or found, and reach the other person directly.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/report/lost" className="btn btn-primary h-12 px-6 text-base">Report lost item</Link>
            <Link to="/report/found" className="btn btn-secondary h-12 px-6 text-base">Report found item</Link>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <CountTile to="/lost" icon={Search} label="Lost items" count={lostCount} dot="bg-lost" />
          <CountTile to="/found" icon={PackageCheck} label="Found items" count={foundCount} dot="bg-accent" />
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-2xl font-medium tracking-tight">Recently reported</h2>
          <div className="flex gap-4 text-sm">
            <Link to="/lost" className="text-ink-2 transition-colors hover:text-ink">All lost</Link>
            <Link to="/found" className="text-ink-2 transition-colors hover:text-ink">All found</Link>
          </div>
        </div>
        {loading ? (
          <Spinner />
        ) : error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : data.length === 0 ? (
          <EmptyState title="No reports yet" text="Be the first to report a lost or found item." />
        ) : (
          <ItemGrid items={data.slice(0, 6)} />
        )}
      </section>
    </div>
  )
}
