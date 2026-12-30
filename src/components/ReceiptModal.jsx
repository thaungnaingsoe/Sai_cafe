import { CheckCircle2, X } from 'lucide-react'
import { formatKs } from '../utils/currency'

function formatOrderTime(isoString) {
  return new Date(isoString).toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function ReceiptModal({ order, onClose }) {
  if (!order) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#2c2118]/40 p-3 sm:items-center">
      <div className="w-full max-w-md rounded-3xl bg-white p-5 shadow-xl">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-ink">Order received</h2>
              <p className="text-sm text-muted">{order.id}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface"
            aria-label="Close order confirmation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mb-2 text-sm text-muted">{formatOrderTime(order.datetime)}</p>
        <p className="mb-4 text-sm text-ink">
          Pickup for {order.customerName} · {order.phone}
        </p>

        <div className="max-h-64 space-y-3 overflow-y-auto">
          {order.items.map((item) => (
            <div key={`${order.id}-${item.productId}`} className="flex items-start justify-between gap-3 text-sm">
              <div>
                <p className="font-semibold text-ink">{item.name}</p>
                <p className="text-muted">
                  {formatKs(item.price)} × {item.quantity}
                </p>
              </div>
              <p className="font-semibold text-ink">{formatKs(item.subtotal)}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#eadfd3] pt-4">
          <span className="font-semibold text-ink">Grand total</span>
          <span className="text-xl font-bold text-primary">{formatKs(order.total)}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 flex min-h-12 w-full items-center justify-center rounded-2xl bg-primary px-4 font-semibold text-white hover:bg-primary-dark"
        >
          Back to menu
        </button>
      </div>
    </div>
  )
}
