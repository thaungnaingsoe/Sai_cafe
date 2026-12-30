import { CheckCircle2, CircleAlert, X } from 'lucide-react'

const TONE_STYLES = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-red-200 bg-red-50 text-red-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-800',
}

export default function Toast({ toast, onClose }) {
  if (!toast) return null

  const Icon = toast.tone === 'success' ? CheckCircle2 : CircleAlert

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div
        className={`pointer-events-auto flex min-h-12 max-w-md items-center gap-3 rounded-2xl border px-4 py-3 shadow-lg ${TONE_STYLES[toast.tone] || TONE_STYLES.success}`}
        role="status"
      >
        <Icon className="h-5 w-5 shrink-0" />
        <p className="flex-1 text-sm font-medium">{toast.message}</p>
        <button
          type="button"
          onClick={onClose}
          className="flex h-12 w-12 items-center justify-center rounded-xl hover:bg-black/5"
          aria-label="Dismiss notification"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
