/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CartItem, MenuItem, PageRoute } from './types/gardenSpice';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { MenuPage } from './components/MenuPage';
import { HiTeaPage } from './components/HiTeaPage';
import { ReservationPage } from './components/ReservationPage';
import { CateringPage } from './components/CateringPage';
import { AboutContactPage } from './components/AboutContactPage';
import { OrderBagDrawer } from './components/OrderBagDrawer';
import { Footer } from './components/Footer';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'menu',
  'hitea',
  'catering',
  'reservations',
  'about',
  'contact',
  'privacy',
  'terms',
];

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace('#', '') as PageRoute;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(parseHashRoute);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 3500);
  };

  const navigate = (page: PageRoute) => {
    setActivePage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    notify(`Added ${item.name} to your Order Bag.`);
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#14261C]">
      <Navbar activePage={activePage} onNavigate={navigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
            cartCount={cartCount}
            onOpenBag={() => setBagOpen(true)}
          />
        )}
        {activePage === 'menu' && (
          <MenuPage
            onAddToCart={handleAddToCart}
            cartCount={cartCount}
            onOpenBag={() => setBagOpen(true)}
            onNavigate={navigate}
          />
        )}
        {activePage === 'hitea' && <HiTeaPage onNavigate={navigate} />}
        {activePage === 'reservations' && <ReservationPage onNotify={notify} />}
        {activePage === 'catering' && <CateringPage onNotify={notify} />}
        {(activePage === 'about' ||
          activePage === 'contact' ||
          activePage === 'privacy' ||
          activePage === 'terms') && (
          <AboutContactPage
            mode={activePage}
            onNavigate={navigate}
            onNotify={notify}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onOpenBag={() => setBagOpen(true)} />

      <OrderBagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onNotify={notify}
      />

      {/* Floating Bag Shortcut when items exist */}
      {cartCount > 0 && !bagOpen && (
        <button
          type="button"
          onClick={() => setBagOpen(true)}
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#163828] text-[#FAF8F3] shadow-xl border border-[#B47B38]/40 text-sm font-medium hover:bg-[#1F4D37] transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 text-[#D6AE7B]" />
          <span>Order Bag</span>
          <span className="font-mono-num text-xs bg-[#B47B38] text-[#FAF8F3] px-2 py-0.5 rounded-full">
            {cartCount}
          </span>
        </button>
      )}

      {/* Subtle Toast Banner */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-md bg-[#14261C] text-[#FAF8F3] text-sm shadow-lg border border-[#B47B38]/40"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
