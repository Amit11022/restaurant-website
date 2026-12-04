import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function Footer() {
  return (
    <footer className="border-t border-[#1F1A17]/10 bg-[#1F1A17] pb-24 text-[#FAF6F0] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
          {/* Brand */}
          <div>
            <p className="font-serif text-3xl font-semibold tracking-tight text-[#FAF6F0]">
              {RESTAURANT_INFO.name}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#B88B4A]">
              {RESTAURANT_INFO.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#FAF6F0]/70">
              Seasonal California ingredients cooked over live white oak, paired with handmade pasta
              and coastal Mediterranean wines.
            </p>
          </div>

          {/* Visit & Contact */}
          <div>
            <h3 className="font-serif text-xl font-medium text-[#FAF6F0]">Visit Us</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF6F0]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B88B4A]" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B88B4A]" />
                <span>{RESTAURANT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B88B4A]" />
                <span>{RESTAURANT_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Hours & Links */}
          <div>
            <h3 className="font-serif text-xl font-medium text-[#FAF6F0]">Dinner Hours</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#FAF6F0]/80">
              {RESTAURANT_INFO.hours.map((item) => (
                <li key={item.days} className="flex items-center justify-between gap-4 border-b border-[#FAF6F0]/10 pb-1.5">
                  <span className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#B88B4A]" />
                    {item.days}
                  </span>
                  <span className="text-[#FAF6F0]/65">{item.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-4 text-xs uppercase tracking-[0.16em] text-[#B88B4A]">
              <Link to="/" className="hover:text-[#FAF6F0] transition">
                Home
              </Link>
              <Link to="/menu" className="hover:text-[#FAF6F0] transition">
                Menu
              </Link>
              <Link to="/reserve" className="hover:text-[#FAF6F0] transition">
                Reservations
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#FAF6F0]/10 pt-6 text-xs text-[#FAF6F0]/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Aurelia Kitchen & Wine Bar. All rights reserved.</p>
          <p>Walk-ins always welcome at the Chef&apos;s Hearth Counter.</p>
        </div>
      </div>
    </footer>
  );
}
