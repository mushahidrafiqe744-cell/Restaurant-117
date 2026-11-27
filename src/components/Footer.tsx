import React from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { TGS_CONTACT } from '../data/gardenSpiceData';
import { PageRoute } from '../types/gardenSpice';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBag: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBag }) => {
  return (
    <footer className="bg-[#163828] text-[#FAF8F3] border-t border-[#B47B38]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif-display text-3xl font-semibold text-[#FAF8F3] tracking-tight text-left cursor-pointer"
            >
              The Garden Spice
            </button>
            <p className="mt-2 text-xs uppercase tracking-widest text-[#D6AE7B]">
              {TGS_CONTACT.parentNursery}
            </p>
            <p className="mt-4 text-sm text-[#FAF8F3]/80 leading-relaxed">
              Lahore&apos;s serene glasshouse &amp; farmhouse dining sanctuary on Canal Road.
              Crafted for multi-generational family dinners, daily Hi-Tea buffets, and
              botanical outdoor celebrations.
            </p>
          </div>

          {/* Dining & Experiences */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#D6AE7B] mb-4">
              Dining &amp; Experiences
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="hover:text-[#D6AE7B] transition-colors cursor-pointer"
                >
                  À La Carte Full Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hitea')}
                  className="hover:text-[#D6AE7B] transition-colors cursor-pointer"
                >
                  Evening Hi-Tea Buffet (5–7 PM)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('catering')}
                  className="hover:text-[#D6AE7B] transition-colors cursor-pointer"
                >
                  Outdoor Catering &amp; Events
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('reservations')}
                  className="hover:text-[#D6AE7B] transition-colors cursor-pointer"
                >
                  Reserve a Table
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBag}
                  className="hover:text-[#D6AE7B] transition-colors cursor-pointer"
                >
                  Takeaway &amp; Delivery Bag
                </button>
              </li>
            </ul>
          </div>

          {/* Venue & Guest Info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#D6AE7B] mb-4">
              The Estate
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#D6AE7B] transition-colors cursor-pointer"
                >
                  Our Story &amp; Dining Zones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#D6AE7B] transition-colors cursor-pointer"
                >
                  Contact &amp; Private Inquiries
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-[#D6AE7B] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="hover:text-[#D6AE7B] transition-colors cursor-pointer"
                >
                  Reservation &amp; Catering Terms
                </button>
              </li>
            </ul>
          </div>

          {/* Lahore Canal Road Details */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#D6AE7B] mb-4">
              Visit Us in Lahore
            </h3>
            <div className="space-y-3 text-sm text-[#FAF8F3]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6AE7B] shrink-0 mt-1" />
                <div>
                  <p>{TGS_CONTACT.address}</p>
                  <a
                    href={TGS_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 mt-1 text-xs text-[#D6AE7B] hover:underline"
                  >
                    Open Directions <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D6AE7B] shrink-0" />
                <span className="font-mono-num text-xs">
                  Daily {TGS_CONTACT.hoursDaily}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D6AE7B] shrink-0 mt-0.5" />
                <div className="font-mono-num text-xs space-y-0.5">
                  <a
                    href={`tel:${TGS_CONTACT.phonePrimary.replace(/-/g, '')}`}
                    className="block hover:text-[#D6AE7B]"
                  >
                    {TGS_CONTACT.phonePrimary}
                  </a>
                  <a
                    href={`tel:${TGS_CONTACT.phoneSecondary.replace(/-/g, '')}`}
                    className="block hover:text-[#D6AE7B]"
                  >
                    {TGS_CONTACT.phoneSecondary}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D6AE7B] shrink-0" />
                <a
                  href={`mailto:${TGS_CONTACT.email}`}
                  className="text-xs hover:text-[#D6AE7B]"
                >
                  {TGS_CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#FAF8F3]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F3]/65">
          <p>
            © {new Date().getFullYear()} The Garden Spice · Canal Road, Lahore. All rights
            reserved.
          </p>
          <p>Dine-In · Hi-Tea Buffet · Takeaway · Outdoor Catering</p>
        </div>
      </div>
    </footer>
  );
};
