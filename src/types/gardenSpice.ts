export type PageRoute =
  | 'home'
  | 'menu'
  | 'hitea'
  | 'catering'
  | 'reservations'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms';

export type MenuCategory =
  | 'Pakistani & Karahi'
  | 'Live BBQ & Tandoor'
  | 'Continental & Steaks'
  | 'Pan Asian & Seafood'
  | 'Hi-Tea Buffet'
  | 'Mocktails & Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  pricePkr: number;
  serving: string;
  spiceLevel: 'Mild' | 'Medium' | 'Classic Spice' | 'Sweet & Botanical';
  description: string;
  image: string;
  signature?: boolean;
  availableForTakeaway: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface DiningZone {
  id: string;
  name: string;
  capacity: string;
  setting: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface CateringPackage {
  id: string;
  name: string;
  tier: string;
  pricePerHeadPkr: number;
  minGuests: number;
  description: string;
  includes: string[];
  image: string;
}

export interface HiTeaSpreadGroup {
  title: string;
  timing: string;
  items: string[];
}

export interface ReservationRecord {
  confirmationCode: string;
  name: string;
  phone: string;
  date: string;
  session: string;
  guests: number;
  zone: string;
  occasion: string;
  notes: string;
}

export interface GuestReview {
  id: string;
  author: string;
  visitType: string;
  rating: number;
  quote: string;
}
