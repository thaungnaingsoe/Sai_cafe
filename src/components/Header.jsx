import { Coffee, Menu, ShoppingBag, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'visit', label: 'Visit' },
]

export default function Header({
  cartCount,
  isNavOpen,
  onToggleNav,
  onNavigate,
  onOpenCart,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#eadfd3] bg-[#fffaf5]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex min-w-0 items-center gap-3 text-left"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
            <Coffee className="h-6 w-6" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-lg font-bold text-ink">Little Oven Cafe</span>
            <span className="block truncate text-xs text-muted">Cafe and bakery</span>
          </span>
        </button>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="rounded-2xl px-4 py-3 text-sm font-semibold text-ink transition hover:bg-[#f3e6d8]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={onOpenCart}
          className="relative ml-auto flex h-12 items-center gap-2 rounded-2xl bg-primary px-4 font-semibold text-white md:ml-2"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="hidden sm:inline">Cart</span>
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-primary">
            {cartCount}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleNav}
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3e6d8] text-ink md:hidden"
          aria-label={isNavOpen ? 'Close menu' : 'Open menu'}
        >
          {isNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isNavOpen ? (
        <nav className="border-t border-[#eadfd3] px-4 py-3 md:hidden">
          <div className="grid gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="flex min-h-12 items-center rounded-2xl bg-white px-4 text-left font-semibold text-ink"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  )
}
