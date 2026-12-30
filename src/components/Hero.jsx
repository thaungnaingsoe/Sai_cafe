import { assetUrl } from '../utils/assetUrl'

export default function Hero({ onViewMenu }) {
  return (
    <section id="home" className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-16">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Fresh every morning</p>
        <h1 className="max-w-xl text-4xl font-bold leading-tight text-ink sm:text-5xl">
          Coffee, bread, and cakes from our little oven.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-7 text-muted">
          Little Oven Cafe is a neighborhood cafe bakery. Order espresso, croissants, and cake slices for pickup, then collect them warm from the counter.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onViewMenu}
            className="flex min-h-12 items-center rounded-2xl bg-primary px-5 font-semibold text-white hover:bg-primary-dark"
          >
            View menu
          </button>
          <a
            href="#visit"
            className="flex min-h-12 items-center rounded-2xl bg-white px-5 font-semibold text-ink ring-1 ring-[#eadfd3]"
          >
            Visit the cafe
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <img src={assetUrl('menu/cappuccino.svg')} alt="Cappuccino" className="h-40 w-full rounded-3xl object-cover shadow-sm sm:h-52" />
        <img src={assetUrl('menu/croissant.svg')} alt="Butter croissant" className="mt-8 h-40 w-full rounded-3xl object-cover shadow-sm sm:h-52" />
        <img src={assetUrl('menu/strawberry-cake.svg')} alt="Strawberry shortcake" className="h-40 w-full rounded-3xl object-cover shadow-sm sm:h-52" />
        <img src={assetUrl('menu/sourdough.svg')} alt="Sourdough loaf" className="mt-8 h-40 w-full rounded-3xl object-cover shadow-sm sm:h-52" />
      </div>
    </section>
  )
}
