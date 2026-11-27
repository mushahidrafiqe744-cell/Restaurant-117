import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, Phone, Users } from 'lucide-react';
import { DINING_ZONES, TGS_CONTACT, TGS_IMAGES } from '../data/gardenSpiceData';
import { ReservationRecord } from '../types/gardenSpice';
import { ResilientImage } from './ResilientImage';

interface ReservationPageProps {
  onNotify: (message: string) => void;
}

export const ReservationPage: React.FC<ReservationPageProps> = ({ onNotify }) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayStr);
  const [session, setSession] = useState('Evening Hi-Tea Buffet (5:00 PM – 7:00 PM)');
  const [guests, setGuests] = useState(4);
  const [zone, setZone] = useState(DINING_ZONES[0].name);
  const [occasion, setOccasion] = useState('Family Dining');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) {
      onNotify('Please complete your name, phone number, and date.');
      return;
    }

    const code = `TGS-RES-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: ReservationRecord = {
      confirmationCode: code,
      name: name.trim(),
      phone: phone.trim(),
      date,
      session,
      guests,
      zone,
      occasion,
      notes: notes.trim(),
    };
    setConfirmed(record);
    onNotify(`Reservation ${code} registered for ${guests} guests.`);
  };

  return (
    <section className="py-14 bg-[#FAF8F3] min-h-[82vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Booking Form or Confirmation */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#163828]/12 p-7 sm:p-9">
            {confirmed ? (
              <div className="space-y-6 py-4">
                <div className="flex items-center gap-3 text-[#163828]">
                  <CheckCircle2 className="w-9 h-9 text-[#163828]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#B47B38]">
                      Table Request Confirmed
                    </p>
                    <h1 className="font-serif-display text-3xl font-semibold">
                      Reference {confirmed.confirmationCode}
                    </h1>
                  </div>
                </div>

                <div className="bg-[#FAF8F3] border border-[#163828]/12 rounded-lg p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#526358] block">
                      Guest Name
                    </span>
                    <span className="font-medium text-[#163828]">{confirmed.name}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#526358] block">
                      Phone
                    </span>
                    <span className="font-mono-num text-[#163828]">{confirmed.phone}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#526358] block">
                      Date &amp; Session
                    </span>
                    <span className="font-medium text-[#163828]">
                      {confirmed.date} · {confirmed.session}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#526358] block">
                      Party &amp; Zone
                    </span>
                    <span className="font-medium text-[#163828]">
                      {confirmed.guests} Guests · {confirmed.zone}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#526358]">
                  Our Canal Road host desk holds reserved tables for 20 minutes past your
                  selected slot. You may also share your reference directly via WhatsApp
                  for instant priority seating.
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${TGS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                      `Hello The Garden Spice! My table reservation code is ${confirmed.confirmationCode} for ${confirmed.guests} guests on ${confirmed.date} (${confirmed.session}) in ${confirmed.zone}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium hover:bg-[#1F4D37]"
                  >
                    Confirm via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmed(null)}
                    className="px-5 py-2.5 rounded-md border border-[#163828]/25 text-[#163828] text-sm font-medium hover:bg-[#163828]/5 cursor-pointer"
                  >
                    Book Another Table
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B47B38]">
                    Canal Road · Lahore
                  </p>
                  <h1 className="font-serif-display text-4xl font-semibold text-[#163828] mt-1">
                    Reserve Your Table
                  </h1>
                  <p className="text-sm text-[#526358] mt-1">
                    Select your preferred dining pavilion, session, and party size.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Bilal Ahmed"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#163828]/20 rounded-md focus:outline-none focus:border-[#163828]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#163828]/20 rounded-md focus:outline-none focus:border-[#163828]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1.5">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      min={todayStr}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#163828]/20 rounded-md focus:outline-none focus:border-[#163828]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1.5">
                      Number of Guests
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={60}
                      required
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value) || 2)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono-num border border-[#163828]/20 rounded-md focus:outline-none focus:border-[#163828]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1.5">
                      Occasion
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#163828]/20 rounded-md focus:outline-none focus:border-[#163828]"
                    >
                      <option>Family Dining</option>
                      <option>Birthday Gathering</option>
                      <option>Anniversary Dinner</option>
                      <option>Corporate Lunch / Hi-Tea</option>
                      <option>Dawat / Group Feast</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1.5">
                      Dining Session
                    </label>
                    <select
                      value={session}
                      onChange={(e) => setSession(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#163828]/20 rounded-md focus:outline-none focus:border-[#163828]"
                    >
                      <option>Lunch (12:30 PM – 4:30 PM)</option>
                      <option>Evening Hi-Tea Buffet (5:00 PM – 7:00 PM)</option>
                      <option>Early Dinner (7:30 PM – 9:30 PM)</option>
                      <option>Late Dinner (9:45 PM – 12:15 AM)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1.5">
                      Preferred Zone
                    </label>
                    <select
                      value={zone}
                      onChange={(e) => setZone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#163828]/20 rounded-md focus:outline-none focus:border-[#163828]"
                    >
                      {DINING_ZONES.map((z) => (
                        <option key={z.id} value={z.name}>
                          {z.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1.5">
                    Special Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="High chair needed, birthday cake arrangement, wheelchair access..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#163828]/20 rounded-md focus:outline-none focus:border-[#163828]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium hover:bg-[#1F4D37] transition-colors cursor-pointer"
                >
                  Confirm Table Reservation
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Venue Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#163828]/15">
              <ResilientImage
                src={TGS_IMAGES.heroGlasshouse}
                alt="Glasshouse Pavilion seating at The Garden Spice"
                className="w-full h-full"
              />
            </div>

            <div className="bg-[#163828] text-[#FAF8F3] rounded-xl p-7 space-y-4">
              <h2 className="font-serif-display text-2xl font-semibold">
                Host Desk &amp; Arrival Notes
              </h2>
              <div className="space-y-3 text-sm text-[#FAF8F3]/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D6AE7B] shrink-0 mt-1" />
                  <span>{TGS_CONTACT.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#D6AE7B] shrink-0" />
                  <span>Open Daily: {TGS_CONTACT.hoursDaily}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-[#D6AE7B] shrink-0" />
                  <span>Kids Play &amp; VR Gaming Zone available for families</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-[#D6AE7B] shrink-0" />
                  <span>Ample guarded farmhouse parking inside estate gates</span>
                </p>
                <div className="pt-2 border-t border-[#FAF8F3]/15 flex items-center gap-4">
                  <a
                    href={`tel:${TGS_CONTACT.phonePrimary.replace(/-/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-mono-num text-xs text-[#D6AE7B] hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {TGS_CONTACT.phonePrimary}
                  </a>
                  <a
                    href={`tel:${TGS_CONTACT.phoneSecondary.replace(/-/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-mono-num text-xs text-[#D6AE7B] hover:underline"
                  >
                    {TGS_CONTACT.phoneSecondary}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
