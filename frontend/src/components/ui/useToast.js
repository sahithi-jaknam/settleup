import { useContext } from 'react'
import { ToastContext } from './toastContext'

/**
 * const toast = useToast()
 * toast.success('Expense added')
 * toast.error(err.message)
 * toast.info('Copied', { description: 'Link copied to clipboard', duration: 3000 })
 */
export default function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}
