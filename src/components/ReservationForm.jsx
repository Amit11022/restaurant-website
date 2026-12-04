import { useState, useMemo } from 'react';
import {
  CalendarDays,
  Clock,
  Users,
  CheckCircle2,
  Sparkles,
  Utensils,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { SEATING_OPTIONS, TIME_SLOT_GROUPS, RESTAURANT_INFO } from '../data/restaurantData';

function formatLocalDateInput(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getNextWeekendDate(targetDayIndex) {
  const today = new Date();
  const diff = (targetDayIndex - today.getDay() + 7) % 7 || 7;
  const target = new Date(today);
  target.setDate(today.getDate() + diff);
  return formatLocalDateInput(target);
}

function formatReadableDate(isoString) {
  if (!isoString) return '';
  const [y, m, d] = isoString.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function ReservationForm({ compactHeader = false }) {
  const todayStr = useMemo(() => formatLocalDateInput(new Date()), []);
  const tomorrowStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return formatLocalDateInput(d);
  }, []);
  const fridayStr = useMemo(() => getNextWeekendDate(5), []);
  const saturdayStr = useMemo(() => getNextWeekendDate(6), []);

  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState(tomorrowStr);
  const [time, setTime] = useState('7:00 PM');
  const [seating, setSeating] = useState('main-dining');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('None');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(() => {
    try {
      const saved = localStorage.getItem('aurelia_last_reservation');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const selectedSeatingObj = SEATING_OPTIONS.find((s) => s.id === seating);

  const isMonday = useMemo(() => {
    if (!date) return false;
    const [y, m, d] = date.split('-').map(Number);
    return new Date(y, m - 1, d).getDay() === 1;
  }, [date]);

  const validate = () => {
    const nextErrors = {};
    if (!date) nextErrors.date = 'Please choose a dining date.';
    else if (date < todayStr) nextErrors.date = 'Please select today or a future date.';
    else if (isMonday) nextErrors.date = 'Aurelia is closed on Mondays. Please pick Tue–Sun.';

    if (!time) nextErrors.time = 'Please select an available seating time.';
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `AUR-${Math.floor(1000 + Math.random() * 9000)}`;
    const booking = {
      code,
      guests,
      date,
      time,
      seatingLabel: selectedSeatingObj?.label || 'Main Dining Room',
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      occasion,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem('aurelia_last_reservation', JSON.stringify(booking));
    } catch {
      // Ignore storage failures
    }
    setConfirmedBooking(booking);
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    try {
      localStorage.removeItem('aurelia_last_reservation');
    } catch {
      // Ignore
    }
  };

  const handleModify = () => {
    if (confirmedBooking) {
      setGuests(confirmedBooking.guests);
      setDate(confirmedBooking.date);
      setTime(confirmedBooking.time);
      setName(confirmedBooking.name);
      setEmail(confirmedBooking.email);
      setPhone(confirmedBooking.phone);
      setOccasion(confirmedBooking.occasion || 'None');
      setNotes(confirmedBooking.notes || '');
    }
    setConfirmedBooking(null);
  };

  if (confirmedBooking) {
    return (
      <div className="rounded-3xl border border-[#4F5D3B]/25 bg-[#FAF6F0] p-6 shadow-sm sm:p-10">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4F5D3B]/15 text-[#4F5D3B]">
              <CheckCircle2 className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F5D3B]">
                Table Confirmed
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#1F1A17]">
                We look forward to hosting you, {confirmedBooking.name.split(' ')[0]}
              </h3>
            </div>
          </div>
          <div className="rounded-2xl border border-[#1F1A17]/10 bg-[#F2ECE1] px-4 py-2 text-left sm:text-right">
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5C4F46]">
              Confirmation Code
            </span>
            <span className="font-mono text-base font-semibold text-[#1F1A17]">
              {confirmedBooking.code}
            </span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#1F1A17]/10 bg-[#F2ECE1]/70 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#5C4F46]">Date</p>
            <p className="mt-1 font-medium text-[#1F1A17]">
              {formatReadableDate(confirmedBooking.date)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#5C4F46]">Seating Time</p>
            <p className="mt-1 font-medium text-[#1F1A17]">{confirmedBooking.time}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#5C4F46]">Party Size</p>
            <p className="mt-1 font-medium text-[#1F1A17]">
              {confirmedBooking.guests} {confirmedBooking.guests === 1 ? 'Guest' : 'Guests'}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#5C4F46]">Dining Area</p>
            <p className="mt-1 font-medium text-[#1F1A17]">{confirmedBooking.seatingLabel}</p>
          </div>
        </div>

        {(confirmedBooking.occasion !== 'None' || confirmedBooking.notes) && (
          <div className="mt-4 rounded-2xl border border-[#1F1A17]/10 bg-white/50 p-4 text-sm text-[#5C4F46]">
            {confirmedBooking.occasion !== 'None' && (
              <p>
                <span className="font-semibold text-[#1F1A17]">Occasion:</span>{' '}
                {confirmedBooking.occasion}
              </p>
            )}
            {confirmedBooking.notes && (
              <p className="mt-1">
                <span className="font-semibold text-[#1F1A17]">Dietary / Seating Notes:</span>{' '}
                {confirmedBooking.notes}
              </p>
            )}
          </div>
        )}

        <p className="mt-5 text-sm text-[#5C4F46]">
          A confirmation summary has been prepared for{' '}
          <span className="font-medium text-[#1F1A17]">{confirmedBooking.email}</span>. Need to
          adjust your party size or running late? Call us at{' '}
          <span className="font-medium text-[#1F1A17]">{RESTAURANT_INFO.phone}</span>.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleModify}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#1F1A17]/20 bg-[#F2ECE1] px-5 py-2.5 text-sm font-medium text-[#1F1A17] transition hover:bg-[#e8dfd0]"
          >
            Modify Reservation
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#9E472A] px-5 py-2.5 text-sm font-medium text-[#FAF6F0] transition hover:bg-[#7F361E]"
          >
            <RotateCcw className="h-4 w-4" />
            Make Another Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#1F1A17]/10 bg-[#FAF6F0] p-5 shadow-[0_12px_40px_-16px_rgba(31,26,23,0.12)] sm:p-8 lg:p-10"
    >
      {!compactHeader && (
        <div className="mb-8 border-b border-[#1F1A17]/10 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E472A]">
            Instant Table Request
          </p>
          <h3 className="mt-1 font-serif text-3xl font-semibold text-[#1F1A17] sm:text-4xl">
            Reserve Your Table
          </h3>
          <p className="mt-2 text-sm text-[#5C4F46]">
            Select your party size, preferred seating area, and evening time slot. For parties of 9
            or more, please call {RESTAURANT_INFO.phone} for private dining.
          </p>
        </div>
      )}

      {/* Step 1: Party Size & Date */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Party Size */}
        <div>
          <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C4F46]">
            <Users className="h-4 w-4 text-[#9E472A]" />
            Party Size
          </label>
          <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8 lg:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setGuests(num)}
                className={`min-h-[44px] cursor-pointer rounded-xl border text-sm font-semibold transition ${
                  guests === num
                    ? 'border-[#9E472A] bg-[#9E472A] text-[#FAF6F0] shadow-sm'
                    : 'border-[#1F1A17]/15 bg-[#F2ECE1]/60 text-[#1F1A17] hover:border-[#9E472A]/50'
                }`}
              >
                {num} {num === 1 ? 'Guest' : ''}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[#5C4F46]">
            Selected: <span className="font-medium text-[#1F1A17]">{guests} {guests === 1 ? 'guest' : 'guests'}</span>
          </p>
        </div>

        {/* Date Picker + Quick Dates */}
        <div>
          <label
            htmlFor="res-date"
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C4F46]"
          >
            <CalendarDays className="h-4 w-4 text-[#9E472A]" />
            Dining Date
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              { label: 'Tonight', value: todayStr },
              { label: 'Tomorrow', value: tomorrowStr },
              { label: 'This Friday', value: fridayStr },
              { label: 'This Saturday', value: saturdayStr },
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  setDate(chip.value);
                  setErrors((prev) => ({ ...prev, date: undefined }));
                }}
                className={`min-h-[36px] cursor-pointer rounded-full border px-3.5 text-xs font-medium transition ${
                  date === chip.value
                    ? 'border-[#1F1A17] bg-[#1F1A17] text-[#FAF6F0]'
                    : 'border-[#1F1A17]/15 bg-[#F2ECE1]/60 text-[#1F1A17] hover:border-[#1F1A17]/40'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
          <input
            id="res-date"
            type="date"
            min={todayStr}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setErrors((prev) => ({ ...prev, date: undefined }));
            }}
            className="mt-2.5 min-h-[44px] w-full rounded-xl border border-[#1F1A17]/15 bg-white px-3.5 py-2 text-sm text-[#1F1A17] focus:border-[#9E472A] focus:outline-none focus:ring-2 focus:ring-[#9E472A]/20"
          />
          {errors.date && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E472A]">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.date}
            </p>
          )}
          {!errors.date && isMonday && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E472A]">
              <AlertCircle className="h-3.5 w-3.5" />
              Heads up: Aurelia is closed on Mondays.
            </p>
          )}
        </div>
      </div>

      {/* Step 2: Seating Area */}
      <div className="mt-7">
        <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C4F46]">
          <Utensils className="h-4 w-4 text-[#9E472A]" />
          Seating Area
        </label>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {SEATING_OPTIONS.map((option) => {
            const active = seating === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSeating(option.id)}
                className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                  active
                    ? 'border-[#9E472A] bg-[#9E472A]/8 ring-1 ring-[#9E472A]'
                    : 'border-[#1F1A17]/12 bg-[#F2ECE1]/50 hover:border-[#1F1A17]/30'
                }`}
              >
                <p className="text-sm font-semibold text-[#1F1A17]">{option.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C4F46]">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Time Slots */}
      <div className="mt-7">
        <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C4F46]">
          <Clock className="h-4 w-4 text-[#9E472A]" />
          Available Seating Times
        </label>
        <div className="mt-3 space-y-4">
          {TIME_SLOT_GROUPS.map((group) => (
            <div key={group.period}>
              <p className="mb-2 text-xs font-medium text-[#5C4F46]">{group.period}</p>
              <div className="flex flex-wrap gap-2">
                {group.slots.map((slot) => {
                  const selected = time === slot.time;
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      onClick={() => {
                        setTime(slot.time);
                        setErrors((prev) => ({ ...prev, time: undefined }));
                      }}
                      className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border px-4 text-sm font-medium transition ${
                        selected
                          ? 'border-[#9E472A] bg-[#9E472A] text-[#FAF6F0] shadow-sm'
                          : 'border-[#1F1A17]/15 bg-white text-[#1F1A17] hover:border-[#9E472A]/60'
                      }`}
                    >
                      <span>{slot.time}</span>
                      {slot.status === 'limited' && !selected && (
                        <span className="rounded-full bg-[#B88B4A]/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#7F361E]">
                          Few
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {errors.time && (
          <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#9E472A]">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.time}
          </p>
        )}
      </div>

      {/* Step 4: Guest Details */}
      <div className="mt-8 border-t border-[#1F1A17]/10 pt-7">
        <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C4F46]">
          <Sparkles className="h-4 w-4 text-[#9E472A]" />
          Guest Contact Details
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="res-name" className="block text-xs font-medium text-[#1F1A17]">
              Full Name *
            </label>
            <input
              id="res-name"
              type="text"
              placeholder="e.g. Elena Rossi"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#1F1A17]/15 bg-white px-3.5 py-2 text-sm text-[#1F1A17] placeholder:text-[#5C4F46]/50 focus:border-[#9E472A] focus:outline-none focus:ring-2 focus:ring-[#9E472A]/20"
            />
            {errors.name && <p className="mt-1 text-xs text-[#9E472A]">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="res-phone" className="block text-xs font-medium text-[#1F1A17]">
              Phone Number *
            </label>
            <input
              id="res-phone"
              type="tel"
              placeholder="(415) 555-0123"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#1F1A17]/15 bg-white px-3.5 py-2 text-sm text-[#1F1A17] placeholder:text-[#5C4F46]/50 focus:border-[#9E472A] focus:outline-none focus:ring-2 focus:ring-[#9E472A]/20"
            />
            {errors.phone && <p className="mt-1 text-xs text-[#9E472A]">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="res-email" className="block text-xs font-medium text-[#1F1A17]">
              Email Address *
            </label>
            <input
              id="res-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#1F1A17]/15 bg-white px-3.5 py-2 text-sm text-[#1F1A17] placeholder:text-[#5C4F46]/50 focus:border-[#9E472A] focus:outline-none focus:ring-2 focus:ring-[#9E472A]/20"
            />
            {errors.email && <p className="mt-1 text-xs text-[#9E472A]">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="res-occasion" className="block text-xs font-medium text-[#1F1A17]">
              Special Occasion
            </label>
            <select
              id="res-occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#1F1A17]/15 bg-white px-3.5 py-2 text-sm text-[#1F1A17] focus:border-[#9E472A] focus:outline-none focus:ring-2 focus:ring-[#9E472A]/20"
            >
              <option value="None">Casual Dinner</option>
              <option value="Birthday">Birthday Celebration</option>
              <option value="Anniversary">Anniversary</option>
              <option value="Date Night">Date Night</option>
              <option value="Business Dinner">Business Dinner</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="res-notes" className="block text-xs font-medium text-[#1F1A17]">
              Dietary Restrictions or Seating Notes
            </label>
            <textarea
              id="res-notes"
              rows={2}
              placeholder="Allergies, gluten-free preference, high chair, or quiet corner request..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#1F1A17]/15 bg-white px-3.5 py-2.5 text-sm text-[#1F1A17] placeholder:text-[#5C4F46]/50 focus:border-[#9E472A] focus:outline-none focus:ring-2 focus:ring-[#9E472A]/20"
            />
          </div>
        </div>
      </div>

      {/* Submit Bar */}
      <div className="mt-7 flex flex-col items-stretch justify-between gap-4 border-t border-[#1F1A17]/10 pt-6 sm:flex-row sm:items-center">
        <div className="text-xs text-[#5C4F46]">
          <span className="font-semibold text-[#1F1A17]">
            {guests} {guests === 1 ? 'Guest' : 'Guests'}
          </span>{' '}
          · {formatReadableDate(date)} · {time} · {selectedSeatingObj?.label}
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#9E472A] px-7 py-3 text-sm font-semibold text-[#FAF6F0] shadow-sm transition hover:bg-[#7F361E] active:scale-[0.99]"
        >
          Confirm Table Reservation
        </button>
      </div>
    </form>
  );
}
