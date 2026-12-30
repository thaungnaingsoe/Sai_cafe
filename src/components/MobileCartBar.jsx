import { ShoppingBag } from 'lucide-react'
import { formatKs } from '../utils/currency'

export default function MobileCartBar({ totalQty, grandTotal, onOpen }) {
  if (totalQty === 0) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 p-3 md:hidden">
      <button
        type="button"
        onClick={onOpen}
        className="flex min-h-14 w-full items-center justify-between rounded-2xl bg-primary px-4 py-3 text-white shadow-lg"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
            <ShoppingBag className="h-6 w-6" />
          </span>
          <span className="text-left">
            <span className="block text-sm text-[#f3e6d8]">{totalQty} in cart</span>
            <span className="block font-bold">View cart</span>
          </span>
        </span>
        <span className="text-lg font-bold">{formatKs(grandTotal)}</span>
      </button>
    </div>
  )
}
