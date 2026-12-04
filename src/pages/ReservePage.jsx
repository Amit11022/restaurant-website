import { MapPin, Phone, Clock, Info } from 'lucide-react';
import ReservationForm from '../components/ReservationForm';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function ReservePage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[#1F1A17]/10 bg-[#F2ECE1]/70">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E472A]">
            Table Reservations
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1F1A17] sm:text-6xl">
            Reserve Your Evening at Aurelia
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C4F46] sm:text-base">
            Whether you prefer the warmth of our open white-oak hearth, an intimate dining room
            table, or the olive-tree courtyard patio, choose your time below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <ReservationForm />
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-3xl border border-[#1F1A17]/10 bg-[#F2ECE1]/70 p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1A17]">
                Dining Information
              </h2>
              <div className="mt-5 space-y-4 text-sm text-[#5C4F46]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E472A]" />
                  <span>{RESTAURANT_INFO.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9E472A]" />
                  <span>{RESTAURANT_INFO.phone}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9E472A]" />
                  <ul className="w-full space-y-1">
                    {RESTAURANT_INFO.hours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-2">
                        <span className="font-medium text-[#1F1A17]">{h.days}</span>
                        <span>{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#1F1A17]/10 bg-[#FAF6F0] p-6 text-sm text-[#5C4F46]">
              <p className="flex items-center gap-2 font-semibold text-[#1F1A17]">
                <Info className="h-4 w-4 text-[#9E472A]" />
                Good to Know
              </p>
              <ul className="mt-3 space-y-2.5 leading-relaxed">
                <li>• Tables are held for 15 minutes past your reservation time.</li>
                <li>• Dietary allergies are happily accommodated with advance notice.</li>
                <li>
                  • Private dining for 9–18 guests is available in our Wine Vault — call{' '}
                  {RESTAURANT_INFO.phone}.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
