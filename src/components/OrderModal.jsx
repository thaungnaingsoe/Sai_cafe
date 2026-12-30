import { X } from 'lucide-react'
import { formatKs } from '../utils/currency'

export default function OrderModal({ totals, form, error, onChange, onClose, onSubmit }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#2c2118]/40 p-3 sm:items-center">
      <form
        className="w-full max-w-md rounded-3xl bg-white p-5 shadow-xl"
        onSubmit={onSubmit}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-ink">Pickup order</h2>
            <p className="text-sm text-muted">Total {formatKs(totals.grandTotal)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface"
            aria-label="Close order form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <label className="mb-3 block text-sm font-semibold text-ink">
          Name
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            className="mt-2 min-h-12 w-full rounded-2xl border border-[#eadfd3] bg-surface px-4 font-normal outline-none focus:border-primary"
            placeholder="Your name"
          />
        </label>

        <label className="mb-3 block text-sm font-semibold text-ink">
          Phone
          <input
            name="phone"
            value={form.phone}
            onChange={onChange}
            className="mt-2 min-h-12 w-full rounded-2xl border border-[#eadfd3] bg-surface px-4 font-normal outline-none focus:border-primary"
            placeholder="09xxxxxxxxx"
          />
        </label>

        <label className="mb-3 block text-sm font-semibold text-ink">
          Pickup note
          <textarea
            name="note"
            value={form.note}
            onChange={onChange}
            rows="3"
            className="mt-2 w-full rounded-2xl border border-[#eadfd3] bg-surface px-4 py-3 font-normal outline-none focus:border-primary"
            placeholder="Pickup time or extra request"
          />
        </label>

        {error ? <p className="mb-3 text-sm font-medium text-red-600">{error}</p> : null}

        <button
          type="submit"
          className="flex min-h-12 w-full items-center justify-center rounded-2xl bg-primary px-4 font-semibold text-white hover:bg-primary-dark"
        >
          Confirm pickup order
        </button>
      </form>
    </div>
  )
}
