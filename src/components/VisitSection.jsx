import { Clock3, MapPin, Phone } from 'lucide-react'

export default function VisitSection() {
  return (
    <section id="visit" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Visit</p>
      <h2 className="mt-2 text-3xl font-bold text-ink">Come by or pick up an order</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-[#eadfd3]">
          <MapPin className="h-6 w-6 text-primary" />
          <h3 className="mt-3 font-bold text-ink">Address</h3>
          <p className="mt-2 text-sm leading-6 text-muted">42 Baker Street, Yangon</p>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-[#eadfd3]">
          <Clock3 className="h-6 w-6 text-primary" />
          <h3 className="mt-3 font-bold text-ink">Hours</h3>
          <p className="mt-2 text-sm leading-6 text-muted">Every day, 7:00 AM to 8:00 PM</p>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-[#eadfd3]">
          <Phone className="h-6 w-6 text-primary" />
          <h3 className="mt-3 font-bold text-ink">Phone</h3>
          <p className="mt-2 text-sm leading-6 text-muted">09 250 118 440</p>
        </div>
      </div>
    </section>
  )
}
