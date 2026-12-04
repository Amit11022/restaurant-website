import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, CalendarDays, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleReserveClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('reserve');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/reserve');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors ${
      isActive
        ? 'text-[#9E472A]'
        : 'text-[#1F1A17]/80 hover:text-[#9E472A]'
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#1F1A17]/10 shadow-[0_2px_16px_-6px_rgba(31,26,23,0.08)]'
            : 'bg-[#FAF6F0]/90 backdrop-blur-sm border-b border-[#1F1A17]/5'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/" className="group flex items-baseline gap-2.5">
            <span className="font-serif text-2xl font-semibold tracking-tight text-[#1F1A17] sm:text-3xl">
              {RESTAURANT_INFO.name}
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C4F46] sm:inline">
              Wood-Fired Kitchen
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/menu" className={navLinkClass}>
              Menu
            </NavLink>
            <NavLink to="/reserve" className={navLinkClass}>
              Reservations
            </NavLink>
            <button
              type="button"
              onClick={handleReserveClick}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#9E472A] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] transition hover:bg-[#7F361E] active:scale-[0.98]"
            >
              <CalendarDays className="h-4 w-4" />
              Reserve a Table
            </button>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#1F1A17]/15 bg-[#FAF6F0] text-[#1F1A17] transition hover:bg-[#F2ECE1] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#1F1A17]/10 bg-[#FAF6F0] px-4 py-5 md:hidden">
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-medium transition ${
                    isActive
                      ? 'bg-[#F2ECE1] text-[#9E472A]'
                      : 'text-[#1F1A17] hover:bg-[#F2ECE1]/60'
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/menu"
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-medium transition ${
                    isActive
                      ? 'bg-[#F2ECE1] text-[#9E472A]'
                      : 'text-[#1F1A17] hover:bg-[#F2ECE1]/60'
                  }`
                }
              >
                Menu & Food Categories
              </NavLink>
              <NavLink
                to="/reserve"
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-medium transition ${
                    isActive
                      ? 'bg-[#F2ECE1] text-[#9E472A]'
                      : 'text-[#1F1A17] hover:bg-[#F2ECE1]/60'
                  }`
                }
              >
                Table Reservations
              </NavLink>
              <button
                type="button"
                onClick={handleReserveClick}
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#9E472A] px-5 py-3.5 text-sm font-semibold text-[#FAF6F0] transition hover:bg-[#7F361E]"
              >
                <CalendarDays className="h-4 w-4" />
                Reserve a Table
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Mobile Sticky Bottom Quick-Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#1F1A17]/10 bg-[#FAF6F0]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <Link
            to="/menu"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#1F1A17]/20 bg-[#F2ECE1] px-4 text-sm font-medium text-[#1F1A17]"
          >
            <UtensilsCrossed className="h-4 w-4 text-[#9E472A]" />
            Menu
          </Link>
          <button
            type="button"
            onClick={handleReserveClick}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#9E472A] px-4 text-sm font-medium text-[#FAF6F0]"
          >
            <CalendarDays className="h-4 w-4" />
            Book Table
          </button>
        </div>
      </div>
    </>
  );
}
