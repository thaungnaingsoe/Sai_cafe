import { assetUrl } from '../utils/assetUrl'

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#fffaf5] py-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">About</p>
          <h2 className="mt-2 text-3xl font-bold text-ink">A small cafe bakery for daily treats</h2>
          <p className="mt-4 leading-7 text-muted">
            We bake bread and cakes before sunrise, then brew coffee for the neighborhood. The menu stays short so every item can be made with care.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl bg-surface p-4">
              <p className="text-2xl font-bold text-primary">7am</p>
              <p className="mt-1 text-sm text-muted">Oven starts</p>
            </div>
            <div className="rounded-3xl bg-surface p-4">
              <p className="text-2xl font-bold text-primary">11</p>
              <p className="mt-1 text-sm text-muted">Menu items</p>
            </div>
            <div className="rounded-3xl bg-surface p-4">
              <p className="text-2xl font-bold text-primary">Pickup</p>
              <p className="mt-1 text-sm text-muted">Order online</p>
            </div>
          </div>
        </div>
        <img
          src={assetUrl('menu/cinnamon-roll.svg')}
          alt="Cinnamon roll"
          className="h-72 w-full rounded-[2rem] object-cover shadow-sm"
        />
      </div>
    </section>
  )
}
