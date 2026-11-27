import React, { useState } from 'react';
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Utensils,
} from 'lucide-react';
import {
  DINING_ZONES,
  GUEST_REVIEWS,
  HITEA_SPREAD_GROUPS,
  MENU_ITEMS,
  TGS_CONTACT,
  TGS_IMAGES,
} from '../data/gardenSpiceData';
import { MenuCategory, MenuItem, PageRoute } from '../types/gardenSpice';
import { ResilientImage } from './ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onAddToCart: (item: MenuItem) => void;
  cartCount: number;
  onOpenBag: () => void;
}

const FEATURED_CATEGORIES: MenuCategory[] = [
  'Pakistani & Karahi',
  'Live BBQ & Tandoor',
  'Continental & Steaks',
  'Pan Asian & Seafood',
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onAddToCart,
  cartCount,
  onOpenBag,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>(
    'Pakistani & Karahi'
  );

  const visibleDishes = MENU_ITEMS.filter(
    (item) => item.category === selectedCategory
  ).slice(0, 3);

  return (
    <div>
      {/* 1. Botanical Glasshouse Hero */}
      <section className="relative min-h-[78vh] flex items-center bg-[#163828] overflow-hidden">
        <ResilientImage
          src={TGS_IMAGES.heroGlasshouse}
          alt="The Garden Spice Glasshouse & Botanical Courtyard in Lahore"
          className="absolute inset-0 w-full h-full opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#112B1E]/95 via-[#163828]/80 to-[#163828]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6AE7B]">
              {TGS_CONTACT.parentNursery} · Canal Road, Lahore
            </p>
            <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-7xl font-semibold text-[#FAF8F3] leading-[1.04] tracking-tight">
              A Serene Glasshouse Table Amidst Living Greens
            </h1>
            <p className="text-base sm:text-lg text-[#FAF8F3]/85 leading-relaxed max-w-xl">
              Step away from the city rush into Lahore&apos;s farmhouse dining sanctuary.
              Charcoal BBQ, slow-simmered Desi Karahi, herb-crusted Steaks, and our
              celebrated daily Hi-Tea Buffet under conservatory glass.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('reservations')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#B47B38] text-[#FAF8F3] text-sm font-medium hover:bg-[#9C682C] transition-colors cursor-pointer"
              >
                Reserve a Table
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-[#FAF8F3]/40 text-[#FAF8F3] text-sm font-medium hover:bg-[#FAF8F3]/10 transition-colors cursor-pointer"
              >
                Explore Full Menu
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FAF8F3]/80 border-t border-[#FAF8F3]/15">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D6AE7B]" />
                Daily {TGS_CONTACT.hoursDaily}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D6AE7B]" />
                Hi-Tea Buffet {TGS_CONTACT.hiteaTiming}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D6AE7B]" />
                Adjacent to Green Forts 2, Canal Road
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Curated Menu Preview */}
      <section className="py-20 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B47B38]">
                From The Farmhouse Kitchen
              </p>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#163828] mt-2">
                Crafted Fresh Over Coals &amp; Woks
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {cartCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenBag}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#163828] text-[#163828] text-sm font-medium hover:bg-[#163828] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Order Bag ({cartCount})
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#163828] hover:text-[#B47B38] transition-colors cursor-pointer"
              >
                View Complete Menu <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Editorial Category Tabs */}
          <div className="flex flex-wrap gap-6 border-b border-[#163828]/15 mb-10">
            {FEATURED_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`pb-3.5 text-sm font-medium transition-colors border-b-2 -mb-px cursor-pointer ${
                    active
                      ? 'border-[#163828] text-[#163828]'
                      : 'border-transparent text-[#526358] hover:text-[#163828]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {visibleDishes.map((dish) => (
              <article
                key={dish.id}
                className="bg-white rounded-lg overflow-hidden border border-[#163828]/10 flex flex-col justify-between group hover:border-[#B47B38]/50 transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#EAE4D7]">
                    <ResilientImage
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-wider text-[#526358]">
                      {dish.serving} · {dish.spiceLevel}
                    </p>
                    <h3 className="font-serif-display text-2xl font-semibold text-[#163828] mt-1.5">
                      {dish.name}
                    </h3>
                    <p className="text-sm text-[#526358] mt-2 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#163828]/8 flex items-center justify-between">
                  <span className="font-mono-num text-base font-semibold text-[#163828]">
                    PKR {dish.pricePkr.toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(dish)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#163828] text-[#FAF8F3] text-xs font-medium hover:bg-[#1F4D37] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Order
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Evening Hi-Tea Buffet Showcase */}
      <section className="py-20 bg-[#F1ECE0] border-y border-[#163828]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg border border-[#163828]/15">
                <ResilientImage
                  src={TGS_IMAGES.hiteaBuffet}
                  alt="The Garden Spice Evening Hi-Tea Buffet Spread"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B47B38]">
                Daily Conservatory Ritual · 5:00 PM – 7:00 PM
              </p>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#163828] leading-tight">
                The Garden Evening Hi-Tea Buffet
              </h2>
              <p className="text-sm sm:text-base text-[#526358] leading-relaxed">
                As golden hour filters through the glasshouse, enjoy over 35 freshly
                replenished dishes spanning live sliders, crispy finger fish, charcoal BBQ
                skewers, Desi favourites, warm Mithai, pastries, and Kashmiri Chai.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {HITEA_SPREAD_GROUPS.slice(0, 2).map((group) => (
                  <div
                    key={group.title}
                    className="bg-white/85 rounded-md p-4 border border-[#163828]/10"
                  >
                    <h3 className="text-sm font-semibold text-[#163828]">
                      {group.title}
                    </h3>
                    <ul className="mt-2 space-y-1 text-xs text-[#526358]">
                      {group.items.slice(0, 3).map((entry) => (
                        <li key={entry}>· {entry}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#526358] block">
                    Adult Buffet Pass
                  </span>
                  <span className="font-mono-num text-xl font-semibold text-[#163828]">
                    PKR 2,499 + tax
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('hitea')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium hover:bg-[#1F4D37] transition-colors cursor-pointer"
                >
                  Explore Full Hi-Tea Spread
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dining Zones & Family Estate */}
      <section className="py-20 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B47B38]">
              Three Distinct Settings
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#163828] mt-2">
              Glasshouse Calm, Open Lawn &amp; Family Joy
            </h2>
            <p className="text-sm sm:text-base text-[#526358] mt-3 leading-relaxed">
              Rooted inside Faizan Nursery Farms, every table is framed by living flora,
              spacious walkways, and dedicated spaces for both quiet dinners and multi-family
              gatherings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {DINING_ZONES.map((zone) => (
              <div
                key={zone.id}
                className="bg-white rounded-lg overflow-hidden border border-[#163828]/10 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] bg-[#EAE4D7] overflow-hidden">
                    <ResilientImage
                      src={zone.image}
                      alt={zone.name}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-wider text-[#B47B38] font-medium">
                      {zone.capacity} · {zone.setting}
                    </p>
                    <h3 className="font-serif-display text-2xl font-semibold text-[#163828] mt-1.5">
                      {zone.name}
                    </h3>
                    <p className="text-sm text-[#526358] mt-2 leading-relaxed">
                      {zone.description}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-[#163828]">
                      {zone.highlights.map((hl) => (
                        <li key={hl}>· {hl}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('reservations')}
                    className="w-full py-2.5 rounded-md border border-[#163828]/25 text-[#163828] text-xs font-semibold hover:bg-[#163828] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                  >
                    Request This Seating Zone
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Outdoor Catering & Bespoke Celebrations */}
      <section className="py-20 bg-[#163828] text-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6AE7B]">
                Private Events &amp; Lahore-Wide Catering
              </p>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-semibold leading-tight">
                Host Beneath Our Pergolas or Bring Our Kitchen to Yours
              </h2>
              <p className="text-sm sm:text-base text-[#FAF8F3]/80 leading-relaxed">
                From intimate Nikah luncheons and corporate dinners to 400-guest Walima
                receptions, our culinary brigade pairs live tandoor &amp; charcoal cooking
                with signature succulent centerpieces straight from Faizan Nursery.
              </p>
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#FAF8F3]/15">
                <div>
                  <span className="font-mono-num text-2xl font-semibold text-[#D6AE7B]">
                    40–450
                  </span>
                  <p className="text-xs text-[#FAF8F3]/75 mt-1">Guest Capacity</p>
                </div>
                <div>
                  <span className="font-mono-num text-2xl font-semibold text-[#D6AE7B]">
                    3 Tiers
                  </span>
                  <p className="text-xs text-[#FAF8F3]/75 mt-1">Custom Buffet Menus</p>
                </div>
                <div>
                  <span className="font-mono-num text-2xl font-semibold text-[#D6AE7B]">
                    Live
                  </span>
                  <p className="text-xs text-[#FAF8F3]/75 mt-1">BBQ &amp; Nursery Decor</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('catering')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B47B38] text-[#FAF8F3] text-sm font-medium hover:bg-[#9C682C] transition-colors cursor-pointer"
                >
                  View Catering Packages
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#FAF8F3]/35 text-[#FAF8F3] text-sm font-medium hover:bg-[#FAF8F3]/10 transition-colors cursor-pointer"
                >
                  Read Our Nursery Story
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#FAF8F3]/20 shadow-2xl">
                <ResilientImage
                  src={TGS_IMAGES.eventCatering}
                  alt="Outdoor pergola catering event at The Garden Spice Lahore"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Guest Voices & Visit Banner */}
      <section className="py-20 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B47B38]">
              Guest Reflections
            </p>
            <h2 className="font-serif-display text-4xl font-semibold text-[#163828] mt-2 mb-8">
              Evenings Remembered Around Our Tables
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GUEST_REVIEWS.map((rev) => (
                <blockquote
                  key={rev.id}
                  className="bg-white p-6 rounded-lg border border-[#163828]/10 flex flex-col justify-between"
                >
                  <p className="text-sm text-[#14261C] leading-relaxed italic">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <footer className="mt-5 pt-4 border-t border-[#163828]/10">
                    <p className="text-sm font-semibold text-[#163828]">{rev.author}</p>
                    <p className="text-xs text-[#526358] mt-0.5">{rev.visitType}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Direct Visit / Booking Card */}
          <div className="bg-white rounded-xl border border-[#163828]/15 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B47B38]">
                Canal Road · Adjacent to Green Forts 2
              </p>
              <h3 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#163828]">
                Planning Dinner or Hi-Tea Tonight?
              </h3>
              <p className="text-sm text-[#526358]">
                Book your preferred glasshouse or garden pergola table online in under a
                minute, or call our host desk directly.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={`tel:${TGS_CONTACT.phonePrimary.replace(/-/g, '')}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#163828]/25 text-[#163828] text-sm font-mono-num font-medium hover:bg-[#163828]/5 transition-colors"
              >
                <Phone className="w-4 h-4" />
                {TGS_CONTACT.phonePrimary}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('reservations')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium hover:bg-[#1F4D37] transition-colors cursor-pointer"
              >
                <Utensils className="w-4 h-4" />
                Book a Table Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
