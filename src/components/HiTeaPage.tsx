import React from 'react';
import { ArrowRight, Clock, Sparkles, Check } from 'lucide-react';
import { HITEA_SPREAD_GROUPS, TGS_CONTACT, TGS_IMAGES } from '../data/gardenSpiceData';
import { PageRoute } from '../types/gardenSpice';
import { ResilientImage } from './ResilientImage';

interface HiTeaPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const HiTeaPage: React.FC<HiTeaPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#FAF8F3]">
      {/* Hero Banner */}
      <section className="bg-[#163828] text-[#FAF8F3] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6AE7B]">
              Daily Conservatory Buffet · 5:00 PM – 7:00 PM
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
              The Garden Spice Evening Hi-Tea Buffet
            </h1>
            <p className="text-sm sm:text-base text-[#FAF8F3]/85 leading-relaxed">
              Served every afternoon inside our botanical Glasshouse Pavilion and open-air
              lawn. Gather family, colleagues, or friends for over 35 hot and cold
              selections, live coal skewers, pastries, and freshly brewed Kashmiri Chai.
            </p>

            <div className="grid grid-cols-2 gap-6 py-4 border-y border-[#FAF8F3]/15 max-w-md">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#D6AE7B]">
                  Adult Buffet
                </p>
                <p className="font-mono-num text-2xl font-semibold mt-1">
                  PKR 2,499
                </p>
                <p className="text-xs text-[#FAF8F3]/70">+ applicable taxes</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#D6AE7B]">
                  Kids (4–10 Yrs)
                </p>
                <p className="font-mono-num text-2xl font-semibold mt-1">
                  PKR 1,350
                </p>
                <p className="text-xs text-[#FAF8F3]/70">Under 4 dine complimentary</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('reservations')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B47B38] text-[#FAF8F3] text-sm font-medium hover:bg-[#9C682C] transition-colors cursor-pointer"
              >
                Reserve Hi-Tea Table
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`https://wa.me/${TGS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                  'Hello The Garden Spice, I would like to reserve a Hi-Tea table (5–7 PM).'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#FAF8F3]/35 text-[#FAF8F3] text-sm font-medium hover:bg-[#FAF8F3]/10 transition-colors"
              >
                WhatsApp Host Desk
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#FAF8F3]/20 shadow-xl">
              <ResilientImage
                src={TGS_IMAGES.hiteaBuffet}
                alt="Evening Hi-Tea Buffet spread at The Garden Spice"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Spread Breakdown */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B47B38]">
                Today&apos;s Curated Spread
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#163828] mt-1">
                Four Stations Replenished Continuously
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-[#526358]">
              <Clock className="w-4 h-4 text-[#B47B38]" />
              Buffet Seating Opens at 4:45 PM · Last Refresh 6:50 PM
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {HITEA_SPREAD_GROUPS.map((group) => (
              <div
                key={group.title}
                className="bg-white p-7 rounded-lg border border-[#163828]/12 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[#163828]/10 pb-3">
                  <h3 className="font-serif-display text-2xl font-semibold text-[#163828]">
                    {group.title}
                  </h3>
                  <span className="text-xs uppercase tracking-wider text-[#B47B38] font-medium">
                    {group.timing}
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm text-[#14261C]">
                  {group.items.map((dish) => (
                    <li key={dish} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#163828] shrink-0 mt-0.5" />
                      <span>{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#F1ECE0] rounded-lg p-7 border border-[#163828]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#B47B38] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-[#163828]">
                  Corporate &amp; Family Group Hi-Tea Bookings (15+ Guests)
                </h3>
                <p className="text-sm text-[#526358] mt-1">
                  Reserve a private conservatory bay or pergola table with complimentary
                  celebration cake table styling.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reservations')}
              className="px-5 py-2.5 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium shrink-0 hover:bg-[#1F4D37] cursor-pointer"
            >
              Book Group Hi-Tea
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
