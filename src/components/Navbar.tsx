import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types/gardenSpice';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Menu', route: 'menu' },
  { label: 'Hi-Tea', route: 'hitea' },
  { label: 'Catering', route: 'catering' },
  { label: 'Our Story', route: 'about' },
  { label: 'Contact', route: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#163828]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full bg-[#163828] text-[#FAF8F3] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M12 20V8" />
              <path d="M12 13C8.5 13 6 10.5 6 7c3.5 0 6 2.5 6 6Z" />
              <path d="M12 11c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6Z" />
            </svg>
          </span>
          <span className="font-serif-display text-2xl font-semibold tracking-tight text-[#163828] whitespace-nowrap">
            The Garden Spice
          </span>
        </button>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.route;
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => handleLinkClick(link.route)}
                className={`text-sm font-medium whitespace-nowrap transition-colors pb-1 border-b-2 cursor-pointer ${
                  isActive
                    ? 'text-[#163828] border-[#B47B38]'
                    : 'text-[#526358] border-transparent hover:text-[#163828]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('reservations')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium whitespace-nowrap hover:bg-[#1F4D37] transition-colors cursor-pointer"
          >
            Reserve Table
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-md text-[#163828] hover:bg-[#163828]/8 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF8F3] border-t border-[#163828]/10 px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.route;
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => handleLinkClick(link.route)}
                className={`block w-full text-left px-3 py-2.5 rounded-md text-sm font-medium cursor-pointer ${
                  isActive
                    ? 'bg-[#163828]/8 text-[#163828]'
                    : 'text-[#526358] hover:bg-[#163828]/5 hover:text-[#163828]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleLinkClick('reservations')}
            className="w-full mt-2 px-4 py-2.5 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium text-center hover:bg-[#1F4D37] cursor-pointer"
          >
            Reserve Table
          </button>
        </div>
      )}
    </header>
  );
};
