import { createContext, useContext } from 'react'

export const ToastContext = createContext(() => {})

/** Returns notify(message, kind) where kind is 'success' or 'error'. */
export const useToast = () => useContext(ToastContext)
