import React, { useState } from 'react';
import { Plus, Search, ShoppingBag, Calendar } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/gardenSpiceData';
import { MenuCategory, MenuItem, PageRoute } from '../types/gardenSpice';
import { ResilientImage } from './ResilientImage';

interface MenuPageProps {
  onAddToCart: (item: MenuItem) => void;
  cartCount: number;
  onOpenBag: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({
  onAddToCart,
  cartCount,
  onOpenBag,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-14 bg-[#FAF8F3] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Bag Action */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#163828]/12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B47B38]">
              Dine-In · Takeaway · Canal Rd Delivery
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#163828] mt-2">
              The Garden Spice Menu
            </h1>
            <p className="text-sm text-[#526358] mt-2 max-w-xl">
              Prepared fresh to order across Pakistani Karahi, Live Charcoal BBQ,
              Continental Steaks, Pan Asian Woks, and Botanical Coolers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#526358] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Karahi, Boti, Steak..."
                className="pl-10 pr-4 py-2.5 text-sm bg-white border border-[#163828]/20 rounded-md w-64 focus:outline-none focus:border-[#163828]"
              />
            </div>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium hover:bg-[#1F4D37] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Order Bag ({cartCount})
            </button>
          </div>
        </div>

        {/* Category Underline Filter Bar */}
        <div className="flex flex-wrap gap-6 py-5 border-b border-[#163828]/10 mb-10">
          {(['All', ...MENU_CATEGORIES] as const).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`text-sm font-medium pb-1.5 border-b-2 transition-colors cursor-pointer ${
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

        {filteredItems.length === 0 ? (
          <div className="bg-white border border-[#163828]/10 rounded-lg p-12 text-center space-y-3">
            <p className="font-serif-display text-2xl text-[#163828]">
              No dishes matched &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-sm font-medium text-[#B47B38] underline cursor-pointer"
            >
              Reset menu filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-lg border border-[#163828]/10 overflow-hidden flex flex-col justify-between hover:border-[#B47B38]/50 transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] bg-[#EAE4D7] overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-wider text-[#526358]">
                      {item.category} · {item.serving} · {item.spiceLevel}
                    </p>
                    <h2 className="font-serif-display text-2xl font-semibold text-[#163828] mt-1.5">
                      {item.name}
                    </h2>
                    <p className="text-sm text-[#526358] mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#163828]/8 flex items-center justify-between">
                  <span className="font-mono-num text-base font-semibold text-[#163828]">
                    PKR {item.pricePkr.toLocaleString()}
                  </span>

                  {item.availableForTakeaway ? (
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#163828] text-[#FAF8F3] text-xs font-medium hover:bg-[#1F4D37] transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add to Order
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigate('reservations')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#163828] text-[#163828] text-xs font-medium hover:bg-[#163828] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Reserve Hi-Tea
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
