
export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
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
  scentProfile: string[]; // e.g., ["Floral", "Woody"]
  topNotes?: string[];
  heartNotes?: string[];
  baseNotes?: string[];
  ingredients?: string[];
  reviews: Review[];
  stock: number;
  isActive: boolean; // Added for enabling/disabling product
}
