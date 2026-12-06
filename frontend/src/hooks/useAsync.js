import { useEffect, useState } from 'react'
import { errorMessage } from '../services/itemService.js'

/**
 * Runs `fn` whenever `deps` change. Loading is derived: a result only counts
 * once it belongs to the current request key.
 */
export default function useAsync(fn, deps) {
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const [reloadKey, setReloadKey] = useState(0)
  const key = `${JSON.stringify(deps)}#${reloadKey}`

  useEffect(() => {
    let cancelled = false
    fn()
      .then((data) => !cancelled && setResult({ key, data, error: null }))
      .catch((e) => !cancelled && setResult({ key, data: null, error: errorMessage(e) }))
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const ready = result.key === key
  return {
    data: ready ? result.data : null,
    error: ready ? result.error : null,
    loading: !ready,
    reload: () => setReloadKey((k) => k + 1),
  }
}
