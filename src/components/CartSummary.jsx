import { formatKs } from '../utils/currency'

export default function CartSummary({ itemCount, totalQty, grandTotal }) {
  return (
    <div className="space-y-2 rounded-2xl bg-surface p-4">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>Total items</span>
        <span className="font-semibold text-ink">{itemCount}</span>
      </div>
      <div className="flex items-center justify-between text-sm text-muted">
        <span>Total quantity</span>
        <span className="font-semibold text-ink">{totalQty}</span>
      </div>
      <div className="flex items-center justify-between border-t border-[#eadfd3] pt-2">
        <span className="font-semibold text-ink">Grand total</span>
        <span className="text-xl font-bold text-primary">{formatKs(grandTotal)}</span>
      </div>
    </div>
  )
}
