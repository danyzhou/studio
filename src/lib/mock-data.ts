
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
  Timestamp, // Timestamp is used for instanceof check or .toDate()
  query,
  where,
  limit as firestoreLimit,
} from 'firebase/firestore';

const PRODUCTS_COLLECTION = 'products';

// Helper function to map Firestore document data to the Product type
const mapDocToProduct = (docId: string, data: any): Product => {
  return {
    id: docId,
    name: data.name || '',
    brand: data.brand || '',
    description: data.description || '',
    longDescription: data.longDescription, // Optional, can be undefined
    price: typeof data.price === 'number' ? data.price : 0,
    imageUrl: data.imageUrl || '',
    imageHint: data.imageHint, // Optional
    scentProfile: Array.isArray(data.scentProfile) ? data.scentProfile : [],
    topNotes: Array.isArray(data.topNotes) ? data.topNotes : undefined,
    heartNotes: Array.isArray(data.heartNotes) ? data.heartNotes : undefined,
    baseNotes: Array.isArray(data.baseNotes) ? data.baseNotes : undefined,
    ingredients: Array.isArray(data.ingredients) ? data.ingredients : undefined,
    stock: typeof data.stock === 'number' ? data.stock : 0,
    isActive: typeof data.isActive === 'boolean' ? data.isActive : false,
    reviews: (Array.isArray(data.reviews) ? data.reviews : []).map((r: any) => {
      let dateStr: string;
      if (r.date?.toDate && typeof r.date.toDate === 'function') { // Check for Firestore Timestamp
        dateStr = r.date.toDate().toISOString();
      } else if (typeof r.date === 'string') {
        dateStr = r.date;
      } else if (r.date instanceof Date) {
        dateStr = r.date.toISOString();
      }
      else {
        // Fallback for unexpected date format, or if date is missing
        dateStr = new Date(0).toISOString(); // Or consider '' or null based on how you want to handle invalid dates
      }
      return {
        id: r.id || '', // Embedded reviews might not have a Firestore-generated ID
        author: r.author || '',
        rating: typeof r.rating === 'number' ? r.rating : 0,
        comment: r.comment || '',
        date: dateStr,
      } as Review;
    }),
  };
};

// --- Product CRUD with Firestore ---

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
  try {
    const productDocRef = doc(db, PRODUCTS_COLLECTION, id);
    const docSnap = await getDoc(productDocRef);
    if (docSnap.exists()) {
      return mapDocToProduct(docSnap.id, docSnap.data());
    } else {
      console.log("No such product document for ID:", id);
      return null;
    }
  } catch (error) {
    console.error("Error fetching product by ID:", id, error);
    return null;
  }
};

export const addProduct = async (productData: NewProductData): Promise<Product | null> => {
  try {
    const productsCollection = collection(db, PRODUCTS_COLLECTION);
    // Ensure reviews are structured correctly if provided, default to empty array
    const dataToSave = {
      ...productData,
      reviews: (productData.reviews || []).map(review => ({
        ...review,
        // If review.date is a string, it's fine. If it's a Date object, Firestore handles conversion.
        // If it's already a Firestore Timestamp, it's also fine.
        // For consistency, ensure dates are strings or Timestamps before saving if coming from complex sources.
        // Here, we assume `NewProductData` provides `date` as string.
      })),
    };
    const docRef = await addDoc(productsCollection, dataToSave);
    // Return the newly created product, matching the Product type structure
    const newProduct = await getDoc(docRef);
    if (newProduct.exists()) {
        return mapDocToProduct(newProduct.id, newProduct.data());
    }
    return null;
  } catch (error) {
    console.error("Error adding product:", error);
    return null;
  }
};

export const updateProduct = async (productId: string, updates: Partial<Omit<Product, 'id'>>): Promise<Product | null> => {
  try {
    const productDocRef = doc(db, PRODUCTS_COLLECTION, productId);
    await updateDoc(productDocRef, updates);
    const updatedDoc = await getDoc(productDocRef);
    if (updatedDoc.exists()) {
      return mapDocToProduct(updatedDoc.id, updatedDoc.data());
    }
    return null;
  } catch (error) {
    console.error("Error updating product:", productId, error);
    return null;
  }
};

export const deleteProduct = async (productId: string): Promise<boolean> => {
  try {
    const productDocRef = doc(db, PRODUCTS_COLLECTION, productId);
    await deleteDoc(productDocRef);
    return true;
  } catch (error) {
    console.error("Error deleting product:", productId, error);
    return false;
  }
}

export const updateProductStock = async (productId: string, newStock: number): Promise<Product | null> => {
  if (newStock < 0) {
    console.error("Stock cannot be negative.");
    // Potentially throw new Error("Stock cannot be negative.");
    return null; 
  }
  return updateProduct(productId, { stock: newStock });
};

export const toggleProductActive = async (productId: string, currentIsActive: boolean): Promise<Product | null> => {
  return updateProduct(productId, { isActive: !currentIsActive });
};


// --- Keeping other mock data related functions for now, can be migrated to Firestore later ---

// This initial productsData can be used to seed the database if needed, but will not be used for runtime data.
const initialProductsData_DO_NOT_USE_FOR_RUNTIME: Product[] = [
    {
    id: '1', // This ID is for mock purposes; Firestore will generate its own.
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
      { id: 'r1', author: 'Jane D.', rating: 5, comment: 'Absolutely love this scent! So fresh and light.', date: '2023-05-10T00:00:00.000Z' },
      { id: 'r2', author: 'Sarah K.', rating: 4, comment: 'Beautiful floral notes, lasts quite long.', date: '2023-06-15T00:00:00.000Z' },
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
      { id: 'r3', author: 'Mike P.', rating: 5, comment: 'Incredible depth and complexity. My new favorite.', date: '2023-07-01T00:00:00.000Z' },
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
      { id: 'r4', author: 'Linda G.', rating: 4, comment: 'Very refreshing, great for hot weather!', date: '2023-08-20T00:00:00.000Z' },
      { id: 'r5', author: 'Tom B.', rating: 5, comment: 'Sharp and clean, exactly what I wanted.', date: '2023-08-22T00:00:00.000Z' },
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
      { id: 'r6', author: 'Chloe M.', rating: 5, comment: 'So cozy and elegant. I get so many compliments!', date: '2024-01-10T00:00:00.000Z' },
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


export const getFeaturedProducts = async (count: number = 3): Promise<Product[]> => {
  try {
    const productsCollection = collection(db, PRODUCTS_COLLECTION);
    const q = query(productsCollection, where("isActive", "==", true), firestoreLimit(count));
    const productSnapshot = await getDocs(q);
    return productSnapshot.docs.map(docSnapshot => mapDocToProduct(docSnapshot.id, docSnapshot.data()));
  } catch (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
};

export const getUniqueBrands = async (): Promise<string[]> => {
  const products = await getAllProducts();
  const brands = new Set(products.map(p => p.brand).filter(Boolean)); // filter(Boolean) to remove empty strings
  return Array.from(brands);
};

export const getUniqueScentProfiles = async (): Promise<string[]> => {
  const products = await getAllProducts();
  const profiles = new Set(products.flatMap(p => p.scentProfile).filter(Boolean));
  return Array.from(profiles);
};

export const productCategories = [
  { name: "Floral Bouquets", profiles: ["Floral", "Rose"] },
  { name: "Fresh & Zesty", profiles: ["Fresh", "Citrus", "Green", "Aquatic"] },
  { name: "Warm & Spicy Woods", profiles: ["Woody", "Spicy", "Amber", "Warm"] },
  { name: "Mysterious Orientals", profiles: ["Oriental"] },
  { name: "Soft & Sweet Musks", profiles: ["Musk", "Powdery", "Sweet"] },
];

export const getProductsByCategory = async (categoryName: string, count: number = Infinity): Promise<Product[]> => {
  const category = productCategories.find(cat => cat.name === categoryName);
  if (!category) return [];

  const allProducts = await getAllProducts(); // This fetches all products then filters client-side.
                                          // For performance with large datasets, this query should be more targeted
                                          // e.g., using 'array-contains-any' if scent profiles are suitable for that.
  const categoryProducts = allProducts.filter(product =>
    product.isActive && product.scentProfile.some(profile => category.profiles.includes(profile))
  );
  return categoryProducts.slice(0, count);
};

// Example seeding function (manual execution or via a script)
/*
export const seedDatabase = async () => {
  console.log("Seeding database with initialProductsData_DO_NOT_USE_FOR_RUNTIME...");
  const productsCollectionRef = collection(db, PRODUCTS_COLLECTION);
  
  // Optional: Check if collection is empty or if specific products already exist
  const currentDocs = await getDocs(query(productsCollectionRef, firestoreLimit(1)));
  if (!currentDocs.empty) {
     console.log("Products collection is not empty. Skipping seed to avoid duplicates.");
     // return; // Uncomment to prevent re-seeding
  }

  for (const product of initialProductsData_DO_NOT_USE_FOR_RUNTIME) {
    const { id, ...dataToSeed } = product; // Exclude the mock 'id'
    
    // Ensure dates in reviews are in ISO string format for consistent seeding as strings
    const reviewsToSeed = dataToSeed.reviews.map(r => ({
        ...r,
        date: typeof r.date === 'string' ? r.date : new Date(r.date).toISOString()
    }));

    const productToSaveInDb = {
        ...dataToSeed,
        reviews: reviewsToSeed
    };

    try {
      // You could use product.name or another unique field as document ID if you want predictable IDs
      // await setDoc(doc(productsCollectionRef, product.name.replace(/\s+/g, '-').toLowerCase()), productToSaveInDb);
      // Or let Firestore auto-generate IDs:
      await addDoc(productsCollectionRef, productToSaveInDb);
      console.log(`Added product: ${dataToSeed.name}`);
    } catch (e) {
      console.error("Error adding document for " + dataToSeed.name + ": ", e);
    }
  }
  console.log("Database seeding completed or skipped.");
};
*/
// To run seedDatabase: You could call this from a temporary page or a script.
// For example, create a temporary admin page that has a button to call seedDatabase().
// Make sure your Firestore security rules allow writes during seeding.
// Example: seedDatabase().then(() => console.log('Seeding finished/checked.')).catch(e => console.error('Seeding error', e));


    