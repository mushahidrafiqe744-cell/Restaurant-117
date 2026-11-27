import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types/gardenSpice';
import { ResilientImage } from './ResilientImage';
import { TGS_CONTACT } from '../data/gardenSpiceData';

interface OrderBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onNotify: (message: string) => void;
}

export const OrderBagDrawer: React.FC<OrderBagDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNotify,
}) => {
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.item.pricePkr * entry.quantity,
    0
  );
  const deliveryFee = orderType === 'delivery' && subtotal > 0 ? 250 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!customerName.trim() || !customerPhone.trim()) {
      onNotify('Please enter your name and phone number.');
      return;
    }
    if (orderType === 'delivery' && !deliveryAddress.trim()) {
      onNotify('Please enter your Lahore delivery address.');
      return;
    }

    const code = `TGS-ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedCode(code);
    onClearCart();
    onNotify(`Order ${code} received! Kitchen confirmation via phone shortly.`);
  };

  const resetAndClose = () => {
    setConfirmedCode(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#14261C]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Takeaway and Delivery Order Bag"
    >
      <div className="w-full max-w-md bg-[#FAF8F3] h-full flex flex-col shadow-2xl border-l border-[#163828]/15">
        <div className="px-6 py-5 border-b border-[#163828]/12 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#163828]" />
            <h2 className="font-serif-display text-2xl font-semibold text-[#163828]">
              Your Order Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-2 rounded-md text-[#526358] hover:text-[#163828] hover:bg-[#163828]/6 cursor-pointer"
            aria-label="Close order bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {confirmedCode ? (
            <div className="bg-white border border-[#163828]/15 rounded-lg p-6 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#163828] mx-auto" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B47B38]">
                Kitchen Order Confirmed
              </p>
              <h3 className="font-serif-display text-3xl font-semibold text-[#163828]">
                {confirmedCode}
              </h3>
              <p className="text-sm text-[#526358] leading-relaxed">
                Thank you, {customerName}. Our Canal Road kitchen has queued your order for{' '}
                {orderType === 'delivery'
                  ? `Cash on Delivery to ${deliveryAddress}`
                  : 'Express Farmhouse Pickup'}
                .
              </p>
              <p className="text-xs text-[#526358]">
                Need faster dispatch? Call{' '}
                <a
                  href={`tel:${TGS_CONTACT.phonePrimary.replace(/-/g, '')}`}
                  className="font-mono-num text-[#163828] underline"
                >
                  {TGS_CONTACT.phonePrimary}
                </a>
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-2.5 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium hover:bg-[#1F4D37] cursor-pointer"
              >
                Return to Menu
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#526358]/50 mx-auto" />
              <p className="font-serif-display text-2xl text-[#163828]">
                Your bag is currently empty
              </p>
              <p className="text-sm text-[#526358] max-w-xs mx-auto">
                Add Karahi, Live BBQ platters, Steaks, or Mocktails from the menu to place
                a takeaway or Lahore delivery order.
              </p>
            </div>
          ) : (
            <>
              {/* Fulfillment Toggle */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#EAE4D7] rounded-md">
                <button
                  type="button"
                  onClick={() => setOrderType('delivery')}
                  className={`py-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                    orderType === 'delivery'
                      ? 'bg-[#163828] text-[#FAF8F3]'
                      : 'text-[#526358] hover:text-[#163828]'
                  }`}
                >
                  Lahore Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType('pickup')}
                  className={`py-2 text-xs font-medium rounded transition-colors cursor-pointer ${
                    orderType === 'pickup'
                      ? 'bg-[#163828] text-[#FAF8F3]'
                      : 'text-[#526358] hover:text-[#163828]'
                  }`}
                >
                  Canal Rd Pickup
                </button>
              </div>

              {/* Cart Items */}
              <div className="space-y-3">
                {items.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 bg-white rounded-lg border border-[#163828]/10"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-md shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-[#14261C] truncate">
                          {item.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#526358] hover:text-red-700 cursor-pointer"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#526358] mt-0.5">{item.serving}</p>
                      <div className="flex items-center justify-between mt-2.5">
                        <span className="font-mono-num text-sm font-semibold text-[#163828]">
                          PKR {(item.pricePkr * quantity).toLocaleString()}
                        </span>
                        <div className="flex items-center gap-2 border border-[#163828]/20 rounded px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="p-0.5 text-[#163828] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono-num text-xs w-4 text-center">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="p-0.5 text-[#163828] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Checkout Form */}
              <form id="bag-checkout-form" onSubmit={handleCheckout} className="space-y-3 pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#526358]">
                  Guest &amp; Dispatch Details (Cash on Delivery / Pickup)
                </h3>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#163828]/20 rounded-md focus:outline-none focus:border-[#163828]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile Number (e.g. 03XX-XXXXXXX)"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#163828]/20 rounded-md focus:outline-none focus:border-[#163828]"
                />
                {orderType === 'delivery' && (
                  <textarea
                    rows={2}
                    required
                    placeholder="Lahore Delivery Address (DHA EME, Bahria, Johar Town, Canal Rd...)"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#163828]/20 rounded-md focus:outline-none focus:border-[#163828]"
                  />
                )}
              </form>
            </>
          )}
        </div>

        {items.length > 0 && !confirmedCode && (
          <div className="px-6 py-4 bg-white border-t border-[#163828]/12 space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-[#526358]">
                <span>Subtotal</span>
                <span className="font-mono-num">PKR {subtotal.toLocaleString()}</span>
              </div>
              {deliveryFee > 0 && (
                <div className="flex justify-between text-[#526358]">
                  <span>Canal Rd Zone Delivery</span>
                  <span className="font-mono-num">PKR {deliveryFee.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-[#163828] pt-1 border-t border-[#163828]/10">
                <span>Total Payable</span>
                <span className="font-mono-num text-base">
                  PKR {total.toLocaleString()}
                </span>
              </div>
            </div>
            <button
              type="submit"
              form="bag-checkout-form"
              className="w-full py-3 rounded-md bg-[#163828] text-[#FAF8F3] text-sm font-medium hover:bg-[#1F4D37] transition-colors cursor-pointer"
            >
              Place Order · Cash on {orderType === 'delivery' ? 'Delivery' : 'Pickup'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
