import { ShoppingBag, X } from 'lucide-react'
import CartItem from './CartItem'
import CartSummary from './CartSummary'
import CheckoutButton from './CheckoutButton'

export default function CartDrawer({
  cart,
  items,
  totals,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
  onClose,
}) {
  const stockById = Object.fromEntries(items.map((item) => [item.id, item.stock]))
  const imageById = Object.fromEntries(items.map((item) => [item.id, item.image]))

  return (
    <div className="fixed inset-0 z-40">
      <button
        type="button"
        className="absolute inset-0 bg-[#2c2118]/40"
        aria-label="Close cart overlay"
        onClick={onClose}
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#eadfd3] px-4 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-ink">Your cart</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-ink"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full min-h-40 flex-col items-center justify-center rounded-2xl bg-surface px-4 text-center">
              <ShoppingBag className="mb-3 h-10 w-10 text-[#d9c7b6]" />
              <p className="font-semibold text-ink">Cart is empty</p>
              <p className="mt-1 text-sm text-muted">Add a coffee, pastry, or cake to start an order.</p>
            </div>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.productId}
                item={item}
                image={imageById[item.productId]}
                maxQuantity={stockById[item.productId] || 0}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            ))
          )}
        </div>

        <div className="space-y-3 border-t border-[#eadfd3] p-4">
          <CartSummary
            itemCount={totals.itemCount}
            totalQty={totals.totalQty}
            grandTotal={totals.grandTotal}
          />
          <CheckoutButton
            totalQty={totals.totalQty}
            grandTotal={totals.grandTotal}
            onCheckout={onCheckout}
          />
        </div>
      </aside>
    </div>
  )
}
