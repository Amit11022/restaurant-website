import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Flame,
  Wine,
  Wheat,
  CalendarDays,
  Clock,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { FOOD_CATEGORIES, MENU_ITEMS, RESTAURANT_INFO } from '../data/restaurantData';
import ReservationForm from '../components/ReservationForm';

export default function HomePage() {
  const featuredCategories = FOOD_CATEGORIES.filter((cat) => cat.id !== 'sides');
  const signatureDishes = MENU_ITEMS.filter((item) => item.tags.includes('Signature')).slice(0, 4);

  const scrollToReserve = () => {
    const el = document.getElementById('reserve');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#1F1A17] text-[#FAF6F0]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-dining.jpg"
            alt="Candlelit dining room and open wood-fired hearth at Aurelia"
            className="h-full w-full object-cover object-center opacity-70"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(24,19,16,0.92) 0%, rgba(24,19,16,0.72) 52%, rgba(24,19,16,0.38) 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/20 bg-[#1F1A17]/60 px-3.5 py-1.5 text-xs font-medium tracking-[0.16em] text-[#F2ECE1] uppercase backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#B88B4A]" />
              Hayes Valley · Open Tonight 5:00 PM – 10:30 PM
            </div>

            <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.03] tracking-tight text-[#FAF6F0] sm:text-6xl lg:text-7xl">
              Wood-fired coastal cooking, poured with warmth.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF6F0]/80 sm:text-lg">
              At Aurelia, heritage pasta is rolled before dusk, wild fish meets live white oak, and
              every table gathers around simple, honest Mediterranean craft.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={scrollToReserve}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#9E472A] px-7 py-3 text-sm font-semibold text-[#FAF6F0] shadow-lg transition hover:bg-[#7F361E] active:scale-[0.99]"
              >
                <CalendarDays className="h-4 w-4" />
                Reserve a Table
              </button>
              <Link
                to="/menu"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#FAF6F0]/35 bg-[#FAF6F0]/10 px-7 py-3 text-sm font-semibold text-[#FAF6F0] backdrop-blur-sm transition hover:bg-[#FAF6F0]/20"
              >
                Explore the Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Craft Pillars */}
      <section className="border-b border-[#1F1A17]/10 bg-[#F2ECE1]/70">
        <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#1F1A17]/10 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          <div className="flex items-start gap-4 py-8 md:pr-8">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#9E472A]/12 text-[#9E472A]">
              <Flame className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1F1A17]">
                Live White-Oak Hearth
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[#5C4F46]">
                Every roast, flatbread, and line-caught catch is kissed by glowing oak embers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 py-8 md:px-8">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#4F5D3B]/12 text-[#4F5D3B]">
              <Wheat className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1F1A17]">
                Daily Hand-Rolled Pasta
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[#5C4F46]">
                Stone-milled semolina, golden pasture yolks, and bronze-die shapes made fresh daily.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 py-8 md:pl-8">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#B88B4A]/18 text-[#7F361E]">
              <Wine className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1F1A17]">
                Coastal Cellar & Spritzes
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[#5C4F46]">
                Old-world volcanic reds, crisp coastal whites, and house-infused bitter aperitifs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Food Categories Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E472A]">
              Explore by Category
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1F1A17] sm:text-5xl">
              Seasonal Food Categories
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#9E472A] transition hover:text-[#7F361E]"
          >
            View full menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCategories.map((category) => (
            <Link
              key={category.id}
              to={`/menu?category=${category.id}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#1F1A17]/10 bg-[#FAF6F0] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(31,26,23,0.22)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F2ECE1]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#FAF6F0]/90 px-3 py-1 text-[11px] font-semibold text-[#1F1A17] backdrop-blur-sm">
                  {category.priceRange}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1F1A17] transition group-hover:text-[#9E472A]">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C4F46]">
                    {category.subtitle}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#9E472A]">
                  Browse {category.shortName}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tonight's Kitchen Signatures */}
      <section className="border-y border-[#1F1A17]/10 bg-[#F2ECE1]/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#9E472A]">
                <Sparkles className="h-3.5 w-3.5" />
                From Tonight&apos;s Pass
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1F1A17] sm:text-5xl">
                Signature Dishes Worth Sharing
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C4F46] sm:text-base">
                Our kitchen writes the menu around what arrives from coastal fishermen and Bay Area
                farms each morning. Start with charred sourdough, linger over saffron pasta, and
                finish with warm citrus cake.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/menu"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F1A17] px-6 py-2.5 text-sm font-medium text-[#FAF6F0] transition hover:bg-[#352d28]"
                >
                  See All 22 Dishes
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {signatureDishes.map((dish) => (
                <div
                  key={dish.id}
                  className="rounded-2xl border border-[#1F1A17]/10 bg-[#FAF6F0] p-5"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-xl font-semibold text-[#1F1A17]">{dish.name}</h3>
                    <span className="shrink-0 font-semibold text-[#9E472A]">${dish.price}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C4F46]">
                    {dish.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {dish.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F2ECE1] px-2.5 py-0.5 text-[11px] font-medium text-[#5C4F46]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Table Reservation Section */}
      <section id="reserve" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E472A]">
              Join Us for Dinner
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1F1A17] sm:text-5xl">
              Book Your Table
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C4F46]">
              Reservations open 30 days in advance. Walk-in guests are always welcome at our
              8-seat Chef&apos;s Hearth Counter.
            </p>

            <div className="mt-7 space-y-4 rounded-3xl border border-[#1F1A17]/10 bg-[#F2ECE1]/70 p-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E472A]" />
                <div>
                  <p className="font-semibold text-[#1F1A17]">Location</p>
                  <p className="mt-0.5 text-[#5C4F46]">{RESTAURANT_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9E472A]" />
                <div className="w-full">
                  <p className="font-semibold text-[#1F1A17]">Service Hours</p>
                  <ul className="mt-1 space-y-1 text-xs text-[#5C4F46]">
                    {RESTAURANT_INFO.hours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-3">
                        <span>{h.days}</span>
                        <span>{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ReservationForm compactHeader />
          </div>
        </div>
      </section>
    </div>
  );
}
