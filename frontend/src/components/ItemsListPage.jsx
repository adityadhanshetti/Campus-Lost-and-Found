import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import SearchBar from './SearchBar.jsx'
import CategoryFilter from './CategoryFilter.jsx'
import ItemGrid from './ItemGrid.jsx'
import Spinner from './Spinner.jsx'
import EmptyState from './EmptyState.jsx'
import ErrorState from './ErrorState.jsx'
import useAsync from '../hooks/useAsync.js'
import useDebounce from '../hooks/useDebounce.js'
import { itemService } from '../services/itemService.js'

/** Shared by the Lost and Found pages. `type` is LOST or FOUND. */
export default function ItemsListPage({ type, title, subtitle, reportPath, reportLabel }) {
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('')
  const debounced = useDebounce(keyword)

  const { data, loading, error, reload } = useAsync(
    () => itemService.byType(type, { keyword: debounced.trim(), category }),
    [type, debounced, category],
  )

  const filtering = Boolean(debounced.trim() || category)

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-medium tracking-tight">{title}</h1>
          <p className="mt-1 text-ink-2">{subtitle}</p>
        </div>
        <Link to={reportPath} className="btn btn-primary self-start"><Plus size={16} strokeWidth={1.5} />{reportLabel}</Link>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <SearchBar value={keyword} onChange={setKeyword} />
        <CategoryFilter value={category} onChange={setCategory} />
      </div>

      <div className="mt-6">
        {loading ? (
          <Spinner />
        ) : error ? (
          <ErrorState message={error} onRetry={reload} />
        ) : data.length === 0 ? (
          <EmptyState
            title={filtering ? 'No matching items' : `No ${type.toLowerCase()} items yet`}
            text={filtering ? 'Try a different name or category.' : 'Active reports will show up here.'}
            action={!filtering && <Link to={reportPath} className="btn btn-primary">{reportLabel}</Link>}
          />
        ) : (
          <ItemGrid items={data} />
        )}
      </div>
    </div>
  )
}
