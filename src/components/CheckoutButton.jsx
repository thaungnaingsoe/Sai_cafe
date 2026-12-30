import { ArrowRight } from 'lucide-react'
import { formatKs } from '../utils/currency'

export default function CheckoutButton({ totalQty, grandTotal, onCheckout }) {
  return (
    <button
      type="button"
      onClick={onCheckout}
      className="flex min-h-14 w-full items-center justify-between rounded-2xl bg-primary px-5 py-3 text-white shadow-md transition hover:bg-primary-dark active:scale-[0.99]"
    >
      <span className="text-left">
        <span className="block text-sm font-medium text-[#f3e6d8]">
          {totalQty} item{totalQty === 1 ? '' : 's'} selected
        </span>
        <span className="block text-lg font-bold">Place order</span>
      </span>
      <span className="flex items-center gap-3">
        <span className="text-lg font-bold">{formatKs(grandTotal)}</span>
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
          <ArrowRight className="h-6 w-6" />
        </span>
      </span>
    </button>
  )
}
