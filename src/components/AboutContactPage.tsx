import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { DINING_ZONES, TGS_CONTACT, TGS_IMAGES } from '../data/gardenSpiceData';
import { PageRoute } from '../types/gardenSpice';
import { ResilientImage } from './ResilientImage';

interface AboutContactPageProps {
  mode: 'about' | 'contact' | 'privacy' | 'terms';
  onNavigate: (page: PageRoute) => void;
  onNotify: (message: string) => void;
}

export const AboutContactPage: React.FC<AboutContactPageProps> = ({
  mode,
  onNavigate,
  onNotify,
}) => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !messageText.trim()) {
      onNotify('Please enter your name and message.');
      return;
    }
    setSent(true);
    onNotify('Your message has been sent to our Canal Road guest team.');
  };

  if (mode === 'privacy' || mode === 'terms') {
    return (
      <section className="py-16 bg-[#FAF8F3] min-h-[75vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 bg-white p-8 sm:p-10 rounded-xl border border-[#163828]/12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B47B38]">
            The Garden Spice · Guest Policies
          </p>
          <h1 className="font-serif-display text-4xl font-semibold text-[#163828]">
            {mode === 'privacy'
              ? 'Privacy & Guest Data Policy'
              : 'Reservation & Catering Terms'}
          </h1>
          {mode === 'privacy' ? (
            <div className="space-y-4 text-sm text-[#526358] leading-relaxed">
              <p>
                The Garden Spice collects contact details submitted via table
                reservations, takeaway orders, and catering proposals solely to
                confirm bookings, prepare requested culinary orders, and coordinate
                event arrangements.
              </p>
              <p>
                We never sell or distribute guest phone numbers or addresses to
                third-party marketing brokers. For updates or deletion of an event
                record, email{' '}
                <a
                  href={`mailto:${TGS_CONTACT.email}`}
                  className="text-[#163828] underline"
                >
                  {TGS_CONTACT.email}
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm text-[#526358] leading-relaxed">
              <p>
                <strong>Table Reservations:</strong> Reserved tables inside the
                Glasshouse Pavilion and Garden Lawn are held for 20 minutes past the
                scheduled arrival time. For parties exceeding 12 guests, prior
                confirmation with our host desk is appreciated.
              </p>
              <p>
                <strong>Evening Hi-Tea Buffet (5:00 PM – 7:00 PM):</strong> Walk-in and
                reserved seating operate continuously across the two-hour conservatory
                window. Kids rates apply strictly to children aged 4–10 years.
              </p>
              <p>
                <strong>Private Events &amp; Catering:</strong> Menu tastings and date
                locks are confirmed upon advance deposit with final headcount due 72
                hours prior to the event.
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="px-5 py-2.5 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </section>
    );
  }

  if (mode === 'about') {
    return (
      <div className="bg-[#FAF8F3]">
        <section className="py-16 bg-[#163828] text-[#FAF8F3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6AE7B]">
                {TGS_CONTACT.parentNursery}
              </p>
              <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold leading-tight">
                Born Among Nursery Greens on Canal Road
              </h1>
              <p className="text-sm sm:text-base text-[#FAF8F3]/85 leading-relaxed">
                The Garden Spice began with a simple idea from Faizan Nursery Farms:
                give Lahore families a dining estate where heirloom plants, glasshouse
                light, honest charcoal cooking, and unhurried conversation coexist.
              </p>
              <p className="text-sm sm:text-base text-[#FAF8F3]/80 leading-relaxed">
                Whether you visit for sizzling Mutton Karahi under the winter stars, an
                air-conditioned Glasshouse Hi-Tea, or weekend time with children in our
                indoor VR &amp; play lounge, every corner reflects botanical calm.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('reservations')}
                className="px-6 py-3 rounded-md bg-[#B47B38] text-[#FAF8F3] text-sm font-medium hover:bg-[#9C682C] cursor-pointer"
              >
                Book Your Visit
              </button>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#FAF8F3]/20">
                <ResilientImage
                  src={TGS_IMAGES.heroGlasshouse}
                  alt="Faizan Nursery Farms and The Garden Spice glasshouse dining"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#163828] mb-8">
              Explore Our Dining &amp; Family Spaces
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {DINING_ZONES.map((zone) => (
                <div
                  key={zone.id}
                  className="bg-white rounded-lg border border-[#163828]/12 p-6 space-y-3"
                >
                  <p className="text-xs uppercase tracking-wider text-[#B47B38] font-medium">
                    {zone.capacity}
                  </p>
                  <h3 className="font-serif-display text-2xl font-semibold text-[#163828]">
                    {zone.name}
                  </h3>
                  <p className="text-sm text-[#526358] leading-relaxed">
                    {zone.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <section className="py-16 bg-[#FAF8F3] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B47B38]">
              Lahore Host &amp; Events Desk
            </p>
            <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#163828] mt-1">
              Visit or Message Us
            </h1>
            <p className="text-sm text-[#526358] mt-2">
              Questions about private dinners, takeaway delivery zones, or group Hi-Tea
              bookings? Reach us directly below.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#163828]/12 p-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#B47B38] shrink-0 mt-1" />
              <div>
                <p className="font-medium text-[#163828]">{TGS_CONTACT.address}</p>
                <a
                  href={TGS_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#B47B38] hover:underline mt-1"
                >
                  Get Directions on Google Maps <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#B47B38] shrink-0" />
              <span>
                Open Daily: <strong className="font-mono-num">{TGS_CONTACT.hoursDaily}</strong>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#B47B38] shrink-0" />
              <span className="font-mono-num">
                {TGS_CONTACT.phonePrimary} · {TGS_CONTACT.phoneSecondary}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#B47B38] shrink-0" />
              <span>{TGS_CONTACT.email}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-xl border border-[#163828]/12 p-7 sm:p-9">
          {sent ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-11 h-11 text-[#163828] mx-auto" />
              <h2 className="font-serif-display text-3xl font-semibold text-[#163828]">
                Message Received
              </h2>
              <p className="text-sm text-[#526358] max-w-md mx-auto">
                Thank you, {senderName}. A member of The Garden Spice hospitality team
                will respond promptly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setMessageText('');
                }}
                className="px-5 py-2.5 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <h2 className="font-serif-display text-2xl font-semibold text-[#163828]">
                Send a Direct Inquiry
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#163828]/20 rounded-md"
                />
                <input
                  type="email"
                  required
                  placeholder="Email or Phone"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#163828]/20 rounded-md"
                />
              </div>
              <textarea
                rows={5}
                required
                placeholder="Tell us how we can help (table query, takeaway, private event, dietary preference)..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#163828]/20 rounded-md"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium hover:bg-[#1F4D37] cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
