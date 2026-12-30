import { Minus, Plus, Trash2 } from 'lucide-react'
import { assetUrl } from '../utils/assetUrl'
import { formatKs } from '../utils/currency'

export default function CartItem({ item, image, maxQuantity, onIncrease, onDecrease, onRemove }) {
  const subtotal = item.price * item.quantity
  const atMax = item.quantity >= maxQuantity

  return (
    <article className="rounded-2xl border border-[#eadfd3] bg-surface p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={assetUrl(image)}
            alt=""
            className="h-14 w-14 shrink-0 rounded-xl object-cover"
          />
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-ink">{item.name}</h3>
            <p className="text-sm text-muted">{formatKs(item.price)} each</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onRemove(item.productId)}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-red-500 transition hover:bg-red-50"
          aria-label={`Remove ${item.name}`}
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onDecrease(item.productId)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e2d0be] bg-white text-primary transition hover:bg-[#f3e6d8]"
            aria-label={`Decrease ${item.name}`}
          >
            <Minus className="h-5 w-5" />
          </button>
          <span className="min-w-8 text-center text-lg font-bold text-ink">{item.quantity}</span>
          <button
            type="button"
            onClick={() => onIncrease(item.productId)}
            disabled={atMax}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-slate-300"
            aria-label={`Increase ${item.name}`}
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
        <p className="text-base font-bold text-ink">{formatKs(subtotal)}</p>
      </div>
    </article>
  )
}
