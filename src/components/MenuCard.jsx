import { Plus } from 'lucide-react'
import { assetUrl } from '../utils/assetUrl'
import { formatKs } from '../utils/currency'

export default function MenuCard({ item, cartQuantity, highlighted, onAdd }) {
  const remaining = item.stock - cartQuantity
  const soldOut = item.stock <= 0
  const maxedInCart = remaining <= 0
  const disabled = soldOut || maxedInCart

  return (
    <article
      className={`overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#eadfd3] transition ${
        highlighted ? 'ring-2 ring-primary' : ''
      }`}
    >
      <div className="relative h-40 bg-[#f3e6d8]">
        <img src={assetUrl(item.image)} alt={item.name} className="h-full w-full object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold capitalize text-primary">
          {item.category}
        </span>
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div>
          <h3 className="text-lg font-bold text-ink">{item.name}</h3>
          <p className="mt-1 text-sm leading-6 text-muted">{item.description}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-lg font-bold text-ink">{formatKs(item.price)}</p>
            <p className="text-xs text-muted">
              {soldOut ? 'Sold out today' : `${remaining} left today`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onAdd(item.id)}
            disabled={disabled}
            className="flex h-12 items-center gap-2 rounded-2xl bg-primary px-4 font-semibold text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <Plus className="h-5 w-5" />
            Add
          </button>
        </div>
      </div>
    </article>
  )
}
