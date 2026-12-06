import { useCallback, useState } from 'react'
import { CheckCircle2, CircleAlert, X } from 'lucide-react'
import { ToastContext } from '../hooks/toastContext.js'

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])

  const notify = useCallback(
    (message, kind = 'success') => {
      const id = Date.now() + Math.random()
      setToasts((t) => [...t, { id, message, kind }])
      setTimeout(() => dismiss(id), 4500)
    },
    [dismiss],
  )

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div className="fixed inset-x-4 bottom-4 z-50 flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:items-end" aria-live="polite">
        {toasts.map((t) => {
          const Icon = t.kind === 'error' ? CircleAlert : CheckCircle2
          return (
            <div key={t.id} role="status" className="flex w-full max-w-sm items-start gap-3 rounded-xl border border-line bg-surface p-3 pr-2 shadow-md sm:w-auto">
              <Icon size={18} strokeWidth={1.5} className={`mt-0.5 shrink-0 ${t.kind === 'error' ? 'text-danger' : 'text-accent'}`} />
              <p className="flex-1 text-sm">{t.message}</p>
              <button onClick={() => dismiss(t.id)} aria-label="Dismiss" className="rounded-md p-1 text-ink-3 transition-colors hover:text-ink">
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
