
import type { Product } from '@/types';

let productsData: Product[] = [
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
    isActive: true,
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
    isActive: true,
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
    isActive: true,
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
    ingredients: ['Alcohol Denat.', 'Parfum (Fragrance)', 'Aqua (Water)', 'Alpha-Isomethyl Ionone'],
    reviews: [
      { id: 'r6', author: 'Chloe M.', rating: 5, comment: 'So cozy and elegant. I get so many compliments!', date: '2024-01-10' },
    ],
    stock: 12,
    isActive: true,
  },
  {
    id: '5',
    name: 'Ocean Breeze',
    brand: 'AquaMarine',
    description: 'A crisp aquatic fragrance that evokes a cool sea breeze.',
    longDescription: 'Ocean Breeze transports you to the seaside with its invigorating blend of aquatic notes, sea salt, and a hint of coastal woods. It\'s a refreshing and clean scent, perfect for those who love the outdoors and the revitalizing power of the ocean.',
    price: 65.00,
    imageUrl: 'https://placehold.co/600x800.png',
    imageHint: 'oceanic perfume',
    scentProfile: ['Aquatic', 'Fresh'],
    topNotes: ['Sea Salt', 'Bergamot'],
    heartNotes: ['Marine Accord', 'Sage'],
    baseNotes: ['Cedarwood', 'Ambergris'],
    ingredients: ['Alcohol Denat.', 'Parfum (Fragrance)', 'Aqua (Water)', 'Benzyl Salicylate'],
    reviews: [],
    stock: 18,
    isActive: true,
  },
  {
    id: '6',
    name: 'Spiced Amber',
    brand: 'Ignis Aromatics',
    description: 'A warm and inviting amber scent with a spicy kick.',
    longDescription: 'Spiced Amber is a rich tapestry of warm amber, exotic spices, and smoldering woods. This comforting yet intriguing fragrance is perfect for cozy evenings and cooler months, creating an aura of warmth and sophistication.',
    price: 95.00,
    imageUrl: 'https://placehold.co/600x800.png',
    imageHint: 'amber perfume',
    scentProfile: ['Amber', 'Spicy', 'Warm'],
    topNotes: ['Cardamom', 'Cinnamon'],
    heartNotes: ['Amber', 'Clove'],
    baseNotes: ['Sandalwood', 'Vanilla', 'Patchouli'],
    ingredients: ['Alcohol Denat.', 'Parfum (Fragrance)', 'Aqua (Water)', 'Cinnamal', 'Limonene'],
    reviews: [],
    stock: 10,
    isActive: true,
  },
  {
    id: '7',
    name: 'Rose Petal Garden',
    brand: 'Fleur & Co.',
    description: 'A classic and romantic rose fragrance, like a walk in a blooming garden.',
    longDescription: 'Rose Petal Garden is an ode to the timeless beauty of the rose. This elegant fragrance features a bouquet of freshly bloomed roses, enhanced by subtle green notes and a soft musky base. It is a truly romantic and feminine scent.',
    price: 82.00,
    imageUrl: 'https://placehold.co/600x800.png',
    imageHint: 'rose perfume',
    scentProfile: ['Floral', 'Rose'],
    topNotes: ['Rose Water', 'Green Leaves'],
    heartNotes: ['Damask Rose', 'Peony'],
    baseNotes: ['White Musk', 'Violet'],
    ingredients: ['Alcohol Denat.', 'Parfum (Fragrance)', 'Aqua (Water)', 'Geraniol', 'Citronellol'],
    reviews: [],
    stock: 14,
    isActive: true,
  },
];

export const getAllProducts = (): Product[] => {
  // Return a copy to prevent direct modification of productsData from outside,
  // though functions within this module will modify it.
  return [...productsData];
};

export const getProductById = (id: string): Product | undefined => {
  return productsData.find(product => product.id === id);
};

export const addProduct = (productData: Omit<Product, 'id' | 'reviews' | 'imageUrl'> & { imageUrl?: string }): Product => {
  const newId = String(Date.now() + Math.random()); // Simple unique ID for mock
  const newProduct: Product = {
    ...productData,
    id: newId,
    reviews: [], // New products start with no reviews
    // Use provided imageUrl or a default placeholder if none (though form will likely provide one)
    imageUrl: productData.imageUrl || `https://placehold.co/600x800.png?text=${encodeURIComponent(productData.name)}`,
    isActive: productData.isActive !== undefined ? productData.isActive : true, // Default to active
  };
  productsData.push(newProduct);
  return newProduct;
};

export const updateProduct = (productId: string, updates: Partial<Omit<Product, 'id'>>): Product | null => {
  const productIndex = productsData.findIndex(p => p.id === productId);
  if (productIndex === -1) {
    return null;
  }
  productsData[productIndex] = { ...productsData[productIndex], ...updates };
  return productsData[productIndex];
};

export const updateProductStock = (productId: string, newStock: number): Product | null => {
  const product = getProductById(productId);
  if (product) {
    product.stock = Math.max(0, newStock); // Ensure stock is not negative
    return updateProduct(productId, { stock: product.stock });
  }
  return null;
};

export const toggleProductActive = (productId: string): Product | null => {
  const product = getProductById(productId);
  if (product) {
    return updateProduct(productId, { isActive: !product.isActive });
  }
  return null;
};


export const getFeaturedProducts = (count: number = 3): Product[] => {
  return productsData.slice(0, count);
};

export const getUniqueBrands = (): string[] => {
  const brands = new Set(productsData.map(p => p.brand));
  return Array.from(brands);
};

export const getUniqueScentProfiles = (): string[] => {
  const profiles = new Set(productsData.flatMap(p => p.scentProfile));
  return Array.from(profiles);
};

export const productCategories = [
  { name: "Floral Bouquets", profiles: ["Floral", "Rose"] },
  { name: "Fresh & Zesty", profiles: ["Fresh", "Citrus", "Green", "Aquatic"] },
  { name: "Warm & Spicy Woods", profiles: ["Woody", "Spicy", "Amber", "Warm"] },
  { name: "Mysterious Orientals", profiles: ["Oriental"] },
  { name: "Soft & Sweet Musks", profiles: ["Musk", "Powdery", "Sweet"] },
];

export const getProductsByCategory = (categoryName: string, count: number = Infinity): Product[] => {
  const category = productCategories.find(cat => cat.name === categoryName);
  if (!category) return [];

  const categoryProducts = productsData.filter(product =>
    product.isActive && product.scentProfile.some(profile => category.profiles.includes(profile))
  );
  return categoryProducts.slice(0, count);
};
