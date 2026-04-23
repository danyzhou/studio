
export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  longDescription?: string;
  price: number;
  imageUrl: string;
  imageHint?: string;
  scentProfile: string[];
  topNotes?: string[];
  heartNotes?: string[];
  baseNotes?: string[];
  ingredients?: string[];
  reviews: Review[];
  stock: number;
  isActive: boolean;
}

export type NewProductData = Omit<Product, 'id' | 'reviews'> & { reviews?: Review[] };

export interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  contactEmail: string;
  contactPhone: string;
  shopAddress: string;
  currency: string;
  whatsappNumber?: string;
  whatsappMessage?: string;
}
