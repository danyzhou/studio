
import type { Product, NewProductData, Review } from '@/types';
import { db } from './firebase';
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit as firestoreLimit,
} from 'firebase/firestore';
import images from '@/app/lib/placeholder-images.json';

const PRODUCTS_COLLECTION = 'products';

const mapDocToProduct = (docId: string, data: any): Product => {
  return {
    id: docId,
    name: data.name || '',
    brand: data.brand || '',
    description: data.description || '',
    longDescription: data.longDescription || undefined,
    price: typeof data.price === 'number' ? data.price : 0,
    imageUrl: data.imageUrl || images.p1,
    imageHint: data.imageHint || undefined,
    scentProfile: Array.isArray(data.scentProfile) ? data.scentProfile : [],
    topNotes: Array.isArray(data.topNotes) ? (data.topNotes.length > 0 ? data.topNotes : undefined) : undefined,
    heartNotes: Array.isArray(data.heartNotes) ? (data.heartNotes.length > 0 ? data.heartNotes : undefined) : undefined,
    baseNotes: Array.isArray(data.baseNotes) ? (data.baseNotes.length > 0 ? data.baseNotes : undefined) : undefined,
    ingredients: Array.isArray(data.ingredients) ? (data.ingredients.length > 0 ? data.ingredients : undefined) : undefined,
    stock: typeof data.stock === 'number' ? data.stock : 0,
    isActive: typeof data.isActive === 'boolean' ? data.isActive : false,
    reviews: (Array.isArray(data.reviews) ? data.reviews : []).map((r: any) => {
      let dateStr: string;
      if (r.date?.toDate && typeof r.date.toDate === 'function') {
        try {
          dateStr = r.date.toDate().toISOString();
        } catch (e) {
          dateStr = new Date(0).toISOString();
        }
      } else if (typeof r.date === 'string') {
        try {
          dateStr = new Date(r.date).toISOString();
          if (dateStr === "Invalid Date") dateStr = new Date(0).toISOString();
        } catch (e) {
          dateStr = new Date(0).toISOString();
        }
      } else {
        dateStr = new Date(0).toISOString();
      }
      return {
        id: r.id || Math.random().toString(36).substr(2, 9),
        author: r.author || 'Anonymous',
        rating: typeof r.rating === 'number' ? r.rating : 0,
        comment: r.comment || '',
        date: dateStr,
      } as Review;
    }),
  };
};

export const getAllProducts = async (): Promise<Product[]> => {
  try {
    const productsCollection = collection(db, PRODUCTS_COLLECTION);
    const productSnapshot = await getDocs(productsCollection);
    return productSnapshot.docs.map(docSnapshot => mapDocToProduct(docSnapshot.id, docSnapshot.data()));
  } catch (error) {
    console.error("Error fetching all products:", error);
    return [];
  }
};

export const getProductById = async (id: string): Promise<Product | null> => {
  if (!id) return null;
  try {
    const productDocRef = doc(db, PRODUCTS_COLLECTION, id);
    const docSnap = await getDoc(productDocRef);
    if (docSnap.exists()) return mapDocToProduct(docSnap.id, docSnap.data());
    return null;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    return null;
  }
};

export const addProduct = async (productData: NewProductData): Promise<Product | null> => {
  try {
    const productsCollection = collection(db, PRODUCTS_COLLECTION);
    const dataToSave = {
      ...productData,
      reviews: [],
      createdAt: new Date().toISOString(),
    };
    const docRef = await addDoc(productsCollection, dataToSave);
    const newProductSnap = await getDoc(docRef);
    if (newProductSnap.exists()) return mapDocToProduct(newProductSnap.id, newProductSnap.data());
    return null;
  } catch (error) {
    console.error("Error adding product:", error);
    return null;
  }
};

export const updateProduct = async (productId: string, updates: Partial<Omit<Product, 'id'>>): Promise<Product | null> => {
  if (!productId) return null;
  try {
    const productDocRef = doc(db, PRODUCTS_COLLECTION, productId);
    await updateDoc(productDocRef, updates);
    const updatedDoc = await getDoc(productDocRef);
    if (updatedDoc.exists()) return mapDocToProduct(updatedDoc.id, updatedDoc.data());
    return null;
  } catch (error) {
    console.error("Error updating product:", error);
    return null;
  }
};

export const deleteProduct = async (productId: string): Promise<boolean> => {
  if (!productId) return false;
  try {
    await deleteDoc(doc(db, PRODUCTS_COLLECTION, productId));
    return true;
  } catch (error) {
    console.error("Error deleting product:", error);
    return false;
  }
};

export const updateProductStock = async (productId: string, newStock: number): Promise<Product | null> => {
  return updateProduct(productId, { stock: newStock });
};

export const toggleProductActive = async (productId: string, currentIsActive: boolean): Promise<Product | null> => {
  return updateProduct(productId, { isActive: !currentIsActive });
};

const initialProductsData: Omit<Product, 'id'>[] = [
  {
    name: 'Ephemeral Bloom',
    brand: 'shibel Signature',
    description: 'A delicate floral scent with a hint of morning dew.',
    longDescription: 'Ephemeral Bloom captures the fleeting beauty of a spring garden at dawn. Its composition is a harmonious blend of fresh florals, designed to evoke a sense of purity and new beginnings.',
    price: 75.99,
    imageUrl: images.p1,
    imageHint: 'floral perfume',
    scentProfile: ['Floral', 'Fresh'],
    topNotes: ['Bergamot', 'Water Lily'],
    heartNotes: ['Peony', 'Rose'],
    baseNotes: ['White Musk'],
    stock: 15,
    isActive: true,
    reviews: []
  },
  {
    name: 'Desert Whisper',
    brand: 'shibel Nomad',
    description: 'Warm, mysterious journey through sun-drenched dunes.',
    longDescription: 'Desert Whisper is a tribute to the silent majesty of the Sahara. Opening with spicy saffron, it settles into a rich base of amber and leather.',
    price: 115.00,
    imageUrl: images.p2,
    imageHint: 'desert perfume',
    scentProfile: ['Oriental', 'Woody', 'Spicy'],
    topNotes: ['Saffron', 'Cardamom'],
    heartNotes: ['Smoky Incense'],
    baseNotes: ['Amber', 'Leather'],
    stock: 10,
    isActive: true,
    reviews: []
  },
  {
    name: 'Kyoto Tea',
    brand: 'shibel Zen',
    description: 'A serene and meditative blend of green tea and bamboo.',
    longDescription: 'Kyoto Tea transports you to a quiet tea house in Arashiyama. Crisp green tea notes meet the earthy freshness of bamboo and a touch of matcha.',
    price: 85.00,
    imageUrl: images.p3,
    imageHint: 'green tea perfume',
    scentProfile: ['Fresh', 'Green', 'Zen'],
    topNotes: ['Green Tea', 'Matcha'],
    heartNotes: ['Bamboo', 'Jasmine'],
    baseNotes: ['White Woods'],
    stock: 20,
    isActive: true,
    reviews: []
  },
  {
    name: 'Midnight Oud',
    brand: 'shibel Noir',
    description: 'Rich, deep, and intoxicating oud for the night.',
    longDescription: 'A bold statement of luxury. Dark oud resins mixed with spicy black pepper and a heart of velvet rose.',
    price: 145.00,
    imageUrl: images.p4,
    imageHint: 'luxury oud bottle',
    scentProfile: ['Woody', 'Oriental'],
    topNotes: ['Black Pepper', 'Saffron'],
    heartNotes: ['Damask Rose', 'Oud'],
    baseNotes: ['Sandalwood', 'Patchouli'],
    stock: 5,
    isActive: true,
    reviews: []
  },
  {
    name: 'Oceanic Mist',
    brand: 'shibel Marine',
    description: 'The refreshing power of the deep blue sea.',
    longDescription: 'Crisp sea salt and ozone notes blended with aquatic florals. Like a morning walk along a rugged coastline.',
    price: 68.00,
    imageUrl: images.p5,
    imageHint: 'blue perfume bottle',
    scentProfile: ['Aquatic', 'Fresh'],
    topNotes: ['Sea Salt', 'Bergamot'],
    heartNotes: ['Seaweed', 'Lily'],
    baseNotes: ['Ambergris', 'Driftwood'],
    stock: 25,
    isActive: true,
    reviews: []
  },
  {
    name: 'Velvet Rose',
    brand: 'shibel Signature',
    description: 'A deep, romantic interpretation of the classic rose.',
    longDescription: 'Velvet Rose is a sophisticated fragrance that combines the timeless elegance of Damask Rose with dark, earthy undertones of patchouli and vanilla.',
    price: 89.00,
    imageUrl: images.p6,
    imageHint: 'red rose perfume',
    scentProfile: ['Floral', 'Rose'],
    topNotes: ['Pink Pepper', 'Raspberry'],
    heartNotes: ['Damask Rose', 'Peony'],
    baseNotes: ['Vanilla', 'Patchouli'],
    stock: 12,
    isActive: true,
    reviews: []
  },
  {
    name: 'Silver Birch',
    brand: 'shibel Artisan',
    description: 'Crisp, clean, and energizing like a walk through a birch forest.',
    longDescription: 'Inspired by the high-altitude forests of the North, Silver Birch offers a refreshing blend of citrus and cool woody notes.',
    price: 92.50,
    imageUrl: images.p7,
    imageHint: 'forest perfume bottle',
    scentProfile: ['Woody', 'Fresh'],
    topNotes: ['Grapefruit', 'Lemon'],
    heartNotes: ['White Birch', 'Sage'],
    baseNotes: ['Oakmoss', 'Cedar'],
    stock: 18,
    isActive: true,
    reviews: []
  },
  {
    name: 'Citrus Grove',
    brand: 'shibel Zesty',
    description: 'Sun-ripened citrus fruits blended with aromatic herbs.',
    longDescription: 'Citrus Grove captures the essence of a Mediterranean orchard in mid-summer. Bright lemon and orange notes are balanced by basil and thyme.',
    price: 65.00,
    imageUrl: images.p8,
    imageHint: 'citrus perfume',
    scentProfile: ['Citrus', 'Fresh'],
    topNotes: ['Lemon', 'Mandarin'],
    heartNotes: ['Basil', 'Jasmine'],
    baseNotes: ['Vetiver'],
    stock: 30,
    isActive: true,
    reviews: []
  },
  {
    name: 'Midnight Jasmine',
    brand: 'shibel Night',
    description: 'Intense floral sweetness that blooms under the stars.',
    longDescription: 'Midnight Jasmine is an seductive fragrance that centers around the nocturnal blooming jasmine, enriched with spicy notes of clove and a warm sandalwood base.',
    price: 98.00,
    imageUrl: images.p9,
    imageHint: 'jasmine perfume',
    scentProfile: ['Floral'],
    topNotes: ['Neroli', 'Bergamot'],
    heartNotes: ['Jasmine Sambac', 'Clove'],
    baseNotes: ['Sandalwood', 'Vanilla'],
    stock: 8,
    isActive: true,
    reviews: []
  },
  {
    name: 'Amber Ember',
    brand: 'shibel Oriental',
    description: 'A cozy and warm scent with glowing resinous notes.',
    longDescription: 'Amber Ember evokes the warmth of a crackling fireplace. Its heart of labdanum and benzoin provides a deep, resinous sweetness that lingers on the skin.',
    price: 110.00,
    imageUrl: images.p10,
    imageHint: 'amber perfume bottle',
    scentProfile: ['Oriental', 'Warm'],
    topNotes: ['Cinnamon', 'Honey'],
    heartNotes: ['Labdanum', 'Benzoin'],
    baseNotes: ['Amber', 'Tonka Bean'],
    stock: 14,
    isActive: true,
    reviews: []
  },
  {
    name: 'Rainwater',
    brand: 'shibel Nature',
    description: 'The clean, fresh scent of a spring shower.',
    longDescription: 'Rainwater is a minimalist fragrance that mimics the smell of petrichor and fresh rain on green leaves.',
    price: 72.00,
    imageUrl: images.p11,
    imageHint: 'rain perfume',
    scentProfile: ['Aquatic', 'Fresh', 'Green'],
    topNotes: ['Ozonic Notes', 'Green Apple'],
    heartNotes: ['Water Lily', 'Violet Leaf'],
    baseNotes: ['Clean Musk'],
    stock: 22,
    isActive: true,
    reviews: []
  },
  {
    name: 'Cedar Peak',
    brand: 'shibel Summit',
    description: 'Majestic cedarwood with a breath of mountain air.',
    longDescription: 'Cedar Peak brings the rugged beauty of high mountains to life. Strong cedarwood is accented by cooling juniper and spicy black pepper.',
    price: 105.00,
    imageUrl: images.p12,
    imageHint: 'mountain perfume',
    scentProfile: ['Woody', 'Spicy'],
    topNotes: ['Juniper Berry', 'Black Pepper'],
    heartNotes: ['Atlas Cedarwood', 'Fir Balsam'],
    baseNotes: ['Vetiver', 'Suede'],
    stock: 10,
    isActive: true,
    reviews: []
  },
  {
    name: 'Lavender Fields',
    brand: 'shibel Provence',
    description: 'Relaxing and timeless aromatic lavender.',
    longDescription: 'Transport yourself to the rolling hills of Provence. Lavender Fields is a pure, aromatic blend of high-quality lavender and calming clary sage.',
    price: 68.00,
    imageUrl: images.p13,
    imageHint: 'lavender perfume',
    scentProfile: ['Fresh', 'Aromatic'],
    topNotes: ['French Lavender', 'Bergamot'],
    heartNotes: ['Clary Sage', 'Geranium'],
    baseNotes: ['Coumarin', 'White Musk'],
    stock: 25,
    isActive: true,
    reviews: []
  },
  {
    name: 'Spiced Vanilla',
    brand: 'shibel Gourmand',
    description: 'A sophisticated take on vanilla with exotic spices.',
    longDescription: 'Spiced Vanilla is not your average sweet scent. It pairs rich Madagascar vanilla with smoky tobacco leaves and warm spices for a complex, mature profile.',
    price: 125.00,
    imageUrl: images.p14,
    imageHint: 'vanilla perfume bottle',
    scentProfile: ['Oriental', 'Warm', 'Spicy'],
    topNotes: ['Tobacco Leaf', 'Spicy Notes'],
    heartNotes: ['Vanilla', 'Cacao'],
    baseNotes: ['Dried Fruits', 'Woody Notes'],
    stock: 15,
    isActive: true,
    reviews: []
  },
  {
    name: 'Peppermint Breeze',
    brand: 'shibel Zesty',
    description: 'Ultra-fresh and cooling peppermint and spearmint.',
    longDescription: 'Peppermint Breeze provides an instant burst of energy and coolness. Perfect for hot summer days or after a workout.',
    price: 58.00,
    imageUrl: images.p15,
    imageHint: 'mint perfume',
    scentProfile: ['Fresh', 'Green'],
    topNotes: ['Peppermint', 'Spearmint'],
    heartNotes: ['Eucalyptus', 'Green Tea'],
    baseNotes: ['Cedarwood'],
    stock: 20,
    isActive: true,
    reviews: []
  }
];

export const seedDatabase = async (): Promise<boolean> => {
  try {
    const productsCollection = collection(db, PRODUCTS_COLLECTION);
    const currentDocs = await getDocs(query(productsCollection, firestoreLimit(1)));
    
    // Check if data already exists to avoid duplication
    if (!currentDocs.empty) {
      return false;
    }

    for (const product of initialProductsData) {
      await addDoc(productsCollection, {
        ...product,
        createdAt: new Date().toISOString()
      });
    }
    return true;
  } catch (error) {
    console.error("Error seeding database:", error);
    return false;
  }
};

export const getUniqueBrands = async (): Promise<string[]> => {
  const products = await getAllProducts();
  return Array.from(new Set(products.map(p => p.brand))).sort();
};

export const getUniqueScentProfiles = async (): Promise<string[]> => {
  const products = await getAllProducts();
  return Array.from(new Set(products.flatMap(p => p.scentProfile))).sort();
};

export const productCategories = [
  { name: "Floral Bouquets", profiles: ["Floral", "Rose"] },
  { name: "Fresh & Zesty", profiles: ["Fresh", "Citrus", "Green", "Aquatic", "Zen", "Aromatic"] },
  { name: "Warm & Spicy Woods", profiles: ["Woody", "Spicy", "Amber", "Warm"] },
  { name: "Mysterious Orientals", profiles: ["Oriental"] },
];

export const getProductsByCategory = async (categoryName: string, count: number = Infinity): Promise<Product[]> => {
  const category = productCategories.find(cat => cat.name === categoryName);
  if (!category) return [];
  const allProducts = await getAllProducts();
  return allProducts
    .filter(p => p.isActive && p.scentProfile.some(profile => category.profiles.includes(profile)))
    .slice(0, count);
};
