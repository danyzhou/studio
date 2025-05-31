import type { Product } from '@/types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Ephemeral Bloom',
    brand: 'Aura Fragrances',
    description: 'A delicate floral scent with a hint of morning dew.',
    longDescription: 'Ephemeral Bloom captures the fleeting beauty of a spring garden at dawn. Its composition is a harmonious blend of fresh florals, designed to evoke a sense of purity and new beginnings. Perfect for everyday wear, this fragrance leaves a subtle yet memorable trail.',
    price: 75.99,
    imageUrl: 'https://placehold.co/600x800.png',
    imageHint: 'perfume bottle',
    scentProfile: ['Floral', 'Fresh'],
    topNotes: ['Bergamot', 'Water Lily'],
    heartNotes: ['Peony', 'Rose', 'Freesia'],
    baseNotes: ['White Musk', 'Cedarwood'],
    ingredients: ['Alcohol Denat.', 'Parfum (Fragrance)', 'Aqua (Water)', 'Linalool', 'Citronellol'],
    reviews: [
      { id: 'r1', author: 'Jane D.', rating: 5, comment: 'Absolutely love this scent! So fresh and light.', date: '2023-05-10' },
      { id: 'r2', author: 'Sarah K.', rating: 4, comment: 'Beautiful floral notes, lasts quite long.', date: '2023-06-15' },
    ],
    stock: 15,
  },
  {
    id: '2',
    name: 'Midnight Oud',
    brand: 'Mystique Perfumes',
    description: 'A rich and mysterious oud fragrance with spicy undertones.',
    longDescription: 'Midnight Oud is an intoxicating journey into the heart of the Orient. This captivating scent combines the deep, resinous aroma of oud with a warm blend of spices and precious woods. It is a bold and sophisticated fragrance, ideal for evening occasions and those who wish to make a statement.',
    price: 120.50,
    imageUrl: 'https://placehold.co/600x800.png',
    imageHint: 'luxury perfume',
    scentProfile: ['Woody', 'Spicy', 'Oriental'],
    topNotes: ['Saffron', 'Black Pepper'],
    heartNotes: ['Turkish Rose', 'Oud', 'Patchouli'],
    baseNotes: ['Amber', 'Sandalwood', 'Vanilla'],
    ingredients: ['Alcohol Denat.', 'Parfum (Fragrance)', 'Aqua (Water)', 'Coumarin', 'Eugenol'],
    reviews: [
      { id: 'r3', author: 'Mike P.', rating: 5, comment: 'Incredible depth and complexity. My new favorite.', date: '2023-07-01' },
    ],
    stock: 8,
  },
  {
    id: '3',
    name: 'Citrus Grove',
    brand: 'Zest & Co.',
    description: 'A vibrant and uplifting citrus explosion, perfect for summer.',
    longDescription: 'Citrus Grove is like a burst of sunshine in a bottle. This exhilarating fragrance is packed with zesty citrus notes, balanced by a touch of green freshness. It\'s an energizing and mood-lifting scent, perfect for warm days or whenever you need a pick-me-up.',
    price: 55.00,
    imageUrl: 'https://placehold.co/600x800.png',
    imageHint: 'citrus perfume',
    scentProfile: ['Citrus', 'Fresh', 'Green'],
    topNotes: ['Lemon', 'Grapefruit', 'Mandarin'],
    heartNotes: ['Neroli', 'Basil', 'Petitgrain'],
    baseNotes: ['Vetiver', 'Musk'],
    ingredients: ['Alcohol Denat.', 'Parfum (Fragrance)', 'Aqua (Water)', 'Limonene', 'Citral'],
    reviews: [
      { id: 'r4', author: 'Linda G.', rating: 4, comment: 'Very refreshing, great for hot weather!', date: '2023-08-20' },
      { id: 'r5', author: 'Tom B.', rating: 5, comment: 'Sharp and clean, exactly what I wanted.', date: '2023-08-22' },
    ],
    stock: 22,
  },
  {
    id: '4',
    name: 'Velvet Musk',
    brand: 'Sensuelle Aromas',
    description: 'A warm and comforting musk, soft as velvet.',
    longDescription: 'Velvet Musk envelops you in a soft, comforting embrace. This subtle yet alluring fragrance blends creamy musk with delicate powdery notes and a hint of vanilla. It\'s a skin-like scent that is both intimate and sophisticated.',
    price: 89.00,
    imageUrl: 'https://placehold.co/600x800.png',
    imageHint: 'elegant perfume',
    scentProfile: ['Musk', 'Powdery', 'Sweet'],
    topNotes: ['Ambrette (Musk Mallow)'],
    heartNotes: ['Iris', 'Heliotrope'],
    baseNotes: ['White Musk', 'Vanilla', 'Tonka Bean'],
    reviews: [
      { id: 'r6', author: 'Chloe M.', rating: 5, comment: 'So cozy and elegant. I get so many compliments!', date: '2024-01-10' },
    ],
    stock: 12,
  },
];

export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find(product => product.id === id);
};

export const getAllProducts = (): Product[] => {
  return mockProducts;
};

export const getFeaturedProducts = (count: number = 3): Product[] => {
  return mockProducts.slice(0, count);
};

export const getUniqueBrands = (): string[] => {
  const brands = new Set(mockProducts.map(p => p.brand));
  return Array.from(brands);
};

export const getUniqueScentProfiles = (): string[] => {
  const profiles = new Set(mockProducts.flatMap(p => p.scentProfile));
  return Array.from(profiles);
};
