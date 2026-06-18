export type InstrumentStatus = "In Stock" | "Boutique Custom" | "Custom Commission";

export interface Instrument {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  specifications: Record<string, string>;
  isElite: boolean;
  status: InstrumentStatus;
  rating: number;
  reviews: number;
  year: number;
}

export interface CartItem {
  instrument: Instrument;
  quantity: number;
}

export interface Technician {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export type PageId = "home" | "shop" | "about";
