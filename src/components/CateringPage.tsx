import React, { useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { CATERING_PACKAGES, TGS_CONTACT, TGS_IMAGES } from '../data/gardenSpiceData';
import { ResilientImage } from './ResilientImage';

interface CateringPageProps {
  onNotify: (message: string) => void;
}

export const CateringPage: React.FC<CateringPageProps> = ({ onNotify }) => {
  const [selectedPkgId, setSelectedPkgId] = useState(CATERING_PACKAGES[1].id);
  const [guestCount, setGuestCount] = useState(120);
  const [eventType, setEventType] = useState('Mehndi / Engagement Dinner');
  const [venueLocation, setVenueLocation] = useState('At The Garden Spice Lawn & Pergola');
  const [eventDate, setEventDate] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedPkg =
    CATERING_PACKAGES.find((p) => p.id === selectedPkgId) || CATERING_PACKAGES[0];
  const estimatedTotal = Math.max(guestCount, selectedPkg.minGuests) * selectedPkg.pricePerHeadPkr;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim() || !eventDate) {
      onNotify('Please provide your name, phone number, and preferred event date.');
      return;
    }
    const refCode = `TGS-CAT-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
    onNotify(`Catering proposal request ${refCode} received!`);
  };

  return (
    <div className="bg-[#FAF8F3]">
      {/* Header Hero */}
      <section className="bg-[#163828] text-[#FAF8F3] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6AE7B]">
              Weddings · Corporate Galas · Farmhouse Lawn Events
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
              Botanical Events &amp; Outdoor Catering
            </h1>
            <p className="text-sm sm:text-base text-[#FAF8F3]/85 leading-relaxed">
              Celebrate under our fairy-lit pergolas on Canal Road or invite our full
              live kitchen brigade to your private residence, farmhouse, or corporate
              marquee anywhere in Lahore.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#FAF8F3]/20">
              <ResilientImage
                src={TGS_IMAGES.eventCatering}
                alt="The Garden Spice wedding and event catering setup"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B47B38]">
              Curated Catering Tiers
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#163828] mt-1">
              Customizable Menus &amp; Living Floral Decor
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-16">
            {CATERING_PACKAGES.map((pkg) => {
              const isSelected = pkg.id === selectedPkgId;
              return (
                <div
                  key={pkg.id}
                  className={`bg-white rounded-lg overflow-hidden border flex flex-col justify-between transition-colors ${
                    isSelected
                      ? 'border-[#163828] ring-1 ring-[#163828]'
                      : 'border-[#163828]/12'
                  }`}
                >
                  <div>
                    <div className="aspect-[16/10] bg-[#EAE4D7] overflow-hidden">
                      <ResilientImage
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs uppercase tracking-wider text-[#B47B38] font-medium">
                        {pkg.tier} · Min {pkg.minGuests} Guests
                      </p>
                      <h3 className="font-serif-display text-2xl font-semibold text-[#163828] mt-1.5">
                        {pkg.name}
                      </h3>
                      <p className="font-mono-num text-lg font-semibold text-[#163828] mt-2">
                        PKR {pkg.pricePerHeadPkr.toLocaleString()}{' '}
                        <span className="text-xs font-normal text-[#526358]">
                          / per head
                        </span>
                      </p>
                      <p className="text-sm text-[#526358] mt-3 leading-relaxed">
                        {pkg.description}
                      </p>
                      <ul className="mt-4 space-y-2 text-xs text-[#14261C]">
                        {pkg.includes.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#163828] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      className={`w-full py-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#163828] text-[#FAF8F3]'
                          : 'border border-[#163828]/25 text-[#163828] hover:bg-[#163828] hover:text-[#FAF8F3]'
                      }`}
                    >
                      {isSelected ? 'Selected in Quote Estimator' : 'Select This Package'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Quote Estimator & Request Form */}
          <div className="bg-white rounded-xl border border-[#163828]/15 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B47B38]">
                Instant Budget Estimate
              </p>
              <h3 className="font-serif-display text-3xl font-semibold text-[#163828]">
                Plan Your Event Menu
              </h3>
              <p className="text-sm text-[#526358]">
                Every catering contract includes complimentary tasting for the hosts
                and bespoke succulent accents sourced from Faizan Nursery Farms.
              </p>

              <div className="bg-[#F1ECE0] rounded-lg p-5 space-y-2 border border-[#163828]/10">
                <p className="text-xs uppercase tracking-wider text-[#526358]">
                  Selected Package
                </p>
                <p className="font-semibold text-[#163828]">{selectedPkg.name}</p>
                <div className="pt-2 border-t border-[#163828]/10 flex items-baseline justify-between">
                  <span className="text-xs text-[#526358]">
                    Est. Total ({Math.max(guestCount, selectedPkg.minGuests)} guests)
                  </span>
                  <span className="font-mono-num text-xl font-semibold text-[#163828]">
                    PKR {estimatedTotal.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedRef ? (
                <div className="bg-[#FAF8F3] border border-[#163828]/15 rounded-lg p-6 space-y-4">
                  <div className="flex items-center gap-2.5 text-[#163828]">
                    <CheckCircle2 className="w-7 h-7" />
                    <h4 className="font-serif-display text-2xl font-semibold">
                      Catering Proposal Logged · {submittedRef}
                    </h4>
                  </div>
                  <p className="text-sm text-[#526358]">
                    Thank you, {clientName}. Our Events Manager will contact you on{' '}
                    <span className="font-mono-num text-[#163828]">{clientPhone}</span>{' '}
                    with a custom tasting appointment and floor plan for {guestCount}{' '}
                    guests ({venueLocation}).
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${TGS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                        `Hello The Garden Spice Events! Reference ${submittedRef}: ${eventType} for ${guestCount} guests on ${eventDate} (${selectedPkg.name}).`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-md bg-[#163828] text-[#FAF8F3] text-xs font-semibold"
                    >
                      Fast-Track on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="px-4 py-2.5 rounded-md border border-[#163828]/25 text-xs font-semibold text-[#163828] cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1">
                      Event Type
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#163828]/20 rounded-md"
                    >
                      <option>Mehndi / Engagement Dinner</option>
                      <option>Nikah / Walima Reception</option>
                      <option>Corporate Executive Dinner</option>
                      <option>Birthday / Bridal Shower</option>
                      <option>Private Off-Site Farmhouse Catering</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1">
                      Venue Preference
                    </label>
                    <select
                      value={venueLocation}
                      onChange={(e) => setVenueLocation(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#163828]/20 rounded-md"
                    >
                      <option>At The Garden Spice Lawn &amp; Pergola</option>
                      <option>At The Garden Spice Glasshouse</option>
                      <option>Off-Site Venue / Residence in Lahore</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1">
                      Estimated Guests
                    </label>
                    <input
                      type="number"
                      min={25}
                      max={600}
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value) || 40)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono-num border border-[#163828]/20 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1">
                      Event Date
                    </label>
                    <input
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#163828]/20 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1">
                      Host Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#163828]/20 rounded-md"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#526358] mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="03XX-XXXXXXX"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#163828]/20 rounded-md"
                    />
                  </div>
                  <div className="sm:col-span-2 pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium hover:bg-[#1F4D37] transition-colors cursor-pointer"
                    >
                      Request Custom Catering Proposal
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
