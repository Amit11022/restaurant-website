import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, CalendarDays, Sparkles, X } from 'lucide-react';
import { FOOD_CATEGORIES, MENU_ITEMS } from '../data/restaurantData';

const DIETARY_FILTERS = [
  { id: 'all', label: 'All Dishes' },
  { id: 'V', label: 'Vegetarian (V)' },
  { id: 'GF', label: 'Gluten-Free (GF)' },
  { id: 'Signature', label: "Chef's Signature" },
];

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [dietaryFilter, setDietaryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && FOOD_CATEGORIES.some((c) => c.id === paramCat)) {
      setActiveCategory(paramCat);
    } else if (!paramCat) {
      setActiveCategory('all');
    }
  }, [searchParams]);

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesDietary = dietaryFilter === 'all' || item.tags.includes(dietaryFilter);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesDietary && matchesSearch;
    });
  }, [activeCategory, dietaryFilter, searchQuery]);

  const groupedCategories = useMemo(() => {
    const targetCategories =
      activeCategory === 'all'
        ? FOOD_CATEGORIES
        : FOOD_CATEGORIES.filter((c) => c.id === activeCategory);

    return targetCategories
      .map((cat) => ({
        ...cat,
        items: filteredItems.filter((item) => item.category === cat.id),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, filteredItems]);

  const resetFilters = () => {
    setActiveCategory('all');
    setDietaryFilter('all');
    setSearchQuery('');
    setSearchParams({});
  };

  return (
    <div className="pb-20">
      {/* Menu Header */}
      <section className="border-b border-[#1F1A17]/10 bg-[#F2ECE1]/70">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E472A]">
                Autumn – Winter Evening Menu
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1F1A17] sm:text-6xl">
                Our Kitchen &amp; Cellar
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C4F46] sm:text-base">
                Browse by food category, dietary preference, or ingredient. Every dish is prepared
                fresh to order from our wood-fired hearth and pasta table.
              </p>
            </div>
            <Link
              to="/reserve"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#9E472A] px-6 py-2.5 text-sm font-semibold text-[#FAF6F0] transition hover:bg-[#7F361E]"
            >
              <CalendarDays className="h-4 w-4" />
              Reserve a Table
            </Link>
          </div>

          {/* Search & Dietary Filters */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C4F46]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes or ingredients (e.g. prawn, burrata)..."
                aria-label="Search menu dishes"
                className="min-h-[44px] w-full rounded-full border border-[#1F1A17]/15 bg-[#FAF6F0] pl-10 pr-10 text-sm text-[#1F1A17] placeholder:text-[#5C4F46]/60 focus:border-[#9E472A] focus:outline-none focus:ring-2 focus:ring-[#9E472A]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[#5C4F46] hover:bg-[#F2ECE1]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Dietary filters">
              {DIETARY_FILTERS.map((filter) => {
                const active = dietaryFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setDietaryFilter(filter.id)}
                    className={`min-h-[38px] cursor-pointer rounded-full border px-4 text-xs font-medium transition ${
                      active
                        ? 'border-[#1F1A17] bg-[#1F1A17] text-[#FAF6F0]'
                        : 'border-[#1F1A17]/15 bg-[#FAF6F0] text-[#5C4F46] hover:border-[#1F1A17]/40 hover:text-[#1F1A17]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Tabs */}
      <div className="sticky top-[69px] z-20 border-b border-[#1F1A17]/10 bg-[#FAF6F0]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div
            className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar"
            role="tablist"
            aria-label="Food categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => handleSelectCategory('all')}
              className={`min-h-[40px] shrink-0 cursor-pointer rounded-full px-4 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                activeCategory === 'all'
                  ? 'bg-[#9E472A] text-[#FAF6F0]'
                  : 'bg-[#F2ECE1] text-[#5C4F46] hover:text-[#1F1A17]'
              }`}
            >
              All Categories
            </button>
            {FOOD_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(category.id)}
                  className={`min-h-[40px] shrink-0 cursor-pointer rounded-full px-4 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    active
                      ? 'bg-[#9E472A] text-[#FAF6F0]'
                      : 'bg-[#F2ECE1] text-[#5C4F46] hover:text-[#1F1A17]'
                  }`}
                >
                  {category.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Category Sections & Dishes */}
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        {groupedCategories.length === 0 ? (
          <div className="rounded-3xl border border-[#1F1A17]/10 bg-[#F2ECE1]/60 p-10 text-center">
            <p className="font-serif text-2xl font-semibold text-[#1F1A17]">
              No dishes match those filters
            </p>
            <p className="mt-2 text-sm text-[#5C4F46]">
              Try clearing your search or switching food categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-full bg-[#9E472A] px-6 py-2.5 text-sm font-medium text-[#FAF6F0] transition hover:bg-[#7F361E]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {groupedCategories.map((category) => (
              <section key={category.id} aria-labelledby={`heading-${category.id}`}>
                {/* Category Banner Header */}
                <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-[#1F1A17]/10 bg-[#F2ECE1]/50 p-5 sm:p-7 md:grid-cols-12">
                  <div className="md:col-span-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E472A]">
                      {category.items.length} {category.items.length === 1 ? 'Dish' : 'Dishes'} ·{' '}
                      {category.priceRange}
                    </p>
                    <h2
                      id={`heading-${category.id}`}
                      className="mt-1 font-serif text-3xl font-semibold text-[#1F1A17] sm:text-4xl"
                    >
                      {category.name}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C4F46]">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="overflow-hidden rounded-2xl md:col-span-4">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-36 w-full object-cover sm:h-40"
                    />
                  </div>
                </div>

                {/* Dish Cards */}
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {category.items.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#1F1A17]/10 bg-white/75 p-5 transition hover:border-[#9E472A]/35 hover:shadow-sm"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-serif text-2xl font-semibold leading-snug text-[#1F1A17]">
                            {item.name}
                          </h3>
                          <span className="shrink-0 text-base font-semibold text-[#9E472A]">
                            ${item.price}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#5C4F46]">
                          {item.description}
                        </p>
                      </div>

                      {item.tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                tag === 'Signature'
                                  ? 'bg-[#9E472A]/12 text-[#9E472A]'
                                  : tag === 'V'
                                    ? 'bg-[#4F5D3B]/12 text-[#4F5D3B]'
                                    : 'bg-[#F2ECE1] text-[#5C4F46]'
                              }`}
                            >
                              {tag === 'Signature' && <Sparkles className="h-2.5 w-2.5" />}
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#1F1A17] p-8 text-[#FAF6F0] sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88B4A]">
              Dine With Us
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">
              Ready for dinner by the hearth?
            </h2>
            <p className="mt-2 text-sm text-[#FAF6F0]/75">
              Reserve your preferred dining room, courtyard patio, or hearth counter table online.
            </p>
          </div>
          <Link
            to="/reserve"
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#9E472A] px-7 py-3 text-sm font-semibold text-[#FAF6F0] transition hover:bg-[#7F361E]"
          >
            <CalendarDays className="h-4 w-4" />
            Book a Table
          </Link>
        </div>
      </div>
    </div>
  );
}
