import { CATEGORIES } from '../data/menu'
import MenuCard from './MenuCard'

export default function MenuSection({
  items,
  activeCategory,
  cartQuantityById,
  highlightedId,
  isLoading,
  onCategoryChange,
  onAdd,
}) {
  return (
    <section id="menu" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Menu</p>
          <h2 className="mt-2 text-3xl font-bold text-ink">Today at the cafe</h2>
          <p className="mt-2 text-muted">Choose coffee, bakery, or cake, then add it to your cart.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onCategoryChange(category.id)}
              className={`min-h-12 rounded-2xl px-4 font-semibold ${
                activeCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-ink ring-1 ring-[#eadfd3]'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <p className="rounded-3xl bg-white px-4 py-8 text-center text-muted ring-1 ring-[#eadfd3]">
          Loading the menu from Firebase...
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              cartQuantity={cartQuantityById[item.id] || 0}
              highlighted={highlightedId === item.id}
              onAdd={onAdd}
            />
          ))}
        </div>
      )}
    </section>
  )
}
