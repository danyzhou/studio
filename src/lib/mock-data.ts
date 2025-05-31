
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
  Timestamp,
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
    longDescription: data.longDescription || undefined,
    price: typeof data.price === 'number' ? data.price : 0,
    imageUrl: data.imageUrl || 'https://placehold.co/600x800.png?text=No+Image', // Default placeholder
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
      if (r.date?.toDate && typeof r.date.toDate === 'function') { // Check for Firestore Timestamp
        try {
          dateStr = r.date.toDate().toISOString();
        } catch (e) {
          dateStr = new Date(0).toISOString(); // Fallback for invalid timestamp
        }
      } else if (typeof r.date === 'string') {
        // Attempt to parse and re-format to ensure it's a valid ISO string
        try {
          dateStr = new Date(r.date).toISOString();
          if (dateStr === "Invalid Date") { // Check if parsing failed
             dateStr = new Date(0).toISOString(); // Fallback for invalid date string
          }
        } catch (e) {
          dateStr = new Date(0).toISOString(); // Fallback for unparseable date string
        }
      } else if (r.date instanceof Date) {
         try {
          dateStr = r.date.toISOString();
        } catch (e) {
          dateStr = new Date(0).toISOString(); // Fallback for invalid Date object
        }
      } else {
        dateStr = new Date(0).toISOString(); // Fallback for missing or unexpected date format
      }
      return {
        id: r.id || String(Math.random().toString(36).substr(2, 9)), // Generate a mock ID if missing
        author: r.author || 'Anonymous',
        rating: typeof r.rating === 'number' && r.rating >=0 && r.rating <=5 ? r.rating : 0,
        comment: r.comment || '',
        date: dateStr,
      } as Review;
    }).filter(review => review.id && review.author), // Ensure reviews have basic validity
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
  if (!id) {
    console.error("Error: Product ID is undefined or empty.");
    return null;
  }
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
    const dataToSave = {
      ...productData,
      // Ensure reviews are structured correctly if provided, default to empty array
      reviews: (productData.reviews || []).map(review => ({
        ...review,
        date: review.date ? new Date(review.date).toISOString() : new Date().toISOString(), // Ensure date is ISO string
        id: review.id || String(Math.random().toString(36).substr(2, 9)), // Ensure review ID
      })),
      // Ensure optional array fields are either arrays or not present (Firestore handles undefined well)
      topNotes: productData.topNotes && productData.topNotes.length > 0 ? productData.topNotes : undefined,
      heartNotes: productData.heartNotes && productData.heartNotes.length > 0 ? productData.heartNotes : undefined,
      baseNotes: productData.baseNotes && productData.baseNotes.length > 0 ? productData.baseNotes : undefined,
      ingredients: productData.ingredients && productData.ingredients.length > 0 ? productData.ingredients : undefined,
      imageHint: productData.imageHint || undefined,
      longDescription: productData.longDescription || undefined,
    };
    const docRef = await addDoc(productsCollection, dataToSave);
    const newProductSnap = await getDoc(docRef);
    if (newProductSnap.exists()) {
        return mapDocToProduct(newProductSnap.id, newProductSnap.data());
    }
    return null;
  } catch (error) {
    console.error("Error adding product:", error);
    return null;
  }
};

export const updateProduct = async (productId: string, updates: Partial<Omit<Product, 'id'>>): Promise<Product | null> => {
  if (!productId) {
    console.error("Error: Product ID is undefined or empty for update.");
    return null;
  }
  try {
    const productDocRef = doc(db, PRODUCTS_COLLECTION, productId);
    // Ensure optional array fields are handled correctly:
    // If an empty array is passed for an optional field that should be removed, Firestore might store an empty array.
    // If `undefined` is passed, it should remove the field if it exists, or do nothing if it doesn't.
    // The current `Product` type expects `string[] | undefined`.
    const updateData: Partial<Omit<Product, 'id'>> = { ...updates };
    updateData.topNotes = updates.topNotes && updates.topNotes.length > 0 ? updates.topNotes : undefined;
    updateData.heartNotes = updates.heartNotes && updates.heartNotes.length > 0 ? updates.heartNotes : undefined;
    updateData.baseNotes = updates.baseNotes && updates.baseNotes.length > 0 ? updates.baseNotes : undefined;
    updateData.ingredients = updates.ingredients && updates.ingredients.length > 0 ? updates.ingredients : undefined;
    updateData.longDescription = updates.longDescription || undefined;
    updateData.imageHint = updates.imageHint || undefined;

    await updateDoc(productDocRef, updateData);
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
  if (!productId) {
    console.error("Error: Product ID is undefined or empty for delete.");
    return false;
  }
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
  const brands = new Set(products.map(p => p.brand).filter(Boolean));
  return Array.from(brands).sort();
};

export const getUniqueScentProfiles = async (): Promise<string[]> => {
  const products = await getAllProducts();
  const profiles = new Set(products.flatMap(p => p.scentProfile).filter(Boolean));
  return Array.from(profiles).sort();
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

  // Firestore does not directly support querying for documents where an array field contains ANY of a list of values
  // if the list of values is dynamic and large, without multiple 'array-contains' clauses combined with OR (which is limited).
  // A common workaround for this specific scenario (many-to-many, category to scent profiles) is to:
  // 1. Fetch all products and filter client-side (as done here, suitable for smaller datasets).
  // 2. Denormalize data: Add a `categories` array field to each product document in Firestore.
  //    Then query `where("categories", "array-contains", categoryName)`.
  // 3. Use a more complex data modeling/search solution (e.g., Algolia, Typesense) for advanced filtering.

  // For this prototype, client-side filtering after fetching all active products is acceptable.
  const allProducts = await getAllProducts();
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

  const currentDocs = await getDocs(query(productsCollectionRef, firestoreLimit(1)));
  if (!currentDocs.empty) {
     console.log("Products collection is not empty. Skipping seed to avoid duplicates (or clear collection manually first).");
     // return;
  }

  for (const product of initialProductsData_DO_NOT_USE_FOR_RUNTIME) {
    const { id, ...dataToSeed } = product;

    const reviewsToSeed = dataToSeed.reviews.map(r => ({
        ...r,
        date: typeof r.date === 'string' ? r.date : new Date(r.date).toISOString() // Ensure ISO string
    }));

    const productToSaveInDb = {
        ...dataToSeed,
        reviews: reviewsToSeed,
        // Ensure optional array fields are undefined if empty, or the array itself
        topNotes: dataToSeed.topNotes && dataToSeed.topNotes.length > 0 ? dataToSeed.topNotes : undefined,
        heartNotes: dataToSeed.heartNotes && dataToSeed.heartNotes.length > 0 ? dataToSeed.heartNotes : undefined,
        baseNotes: dataToSeed.baseNotes && dataToSeed.baseNotes.length > 0 ? dataToSeed.baseNotes : undefined,
        ingredients: dataToSeed.ingredients && dataToSeed.ingredients.length > 0 ? dataToSeed.ingredients : undefined,
        longDescription: dataToSeed.longDescription || undefined,
        imageHint: dataToSeed.imageHint || undefined,
    };

    try {
      await addDoc(productsCollectionRef, productToSaveInDb);
      console.log(`Added product: ${dataToSeed.name}`);
    } catch (e) {
      console.error("Error adding document for " + dataToSeed.name + ": ", e);
    }
  }
  console.log("Database seeding completed or skipped.");
};
*/
// To run seedDatabase:
// 1. Uncomment the function.
// 2. Temporarily call it from a page (e.g., `useEffect` in `src/app/page.tsx` but ensure it runs only once).
//    Or create a dedicated script.
//    Example (in a temp component/page):
//    useEffect(() => {
//      const doSeed = async () => {
//        await seedDatabase();
//      };
//      // doSeed(); // Call it once, then comment out
//    }, []);
// 3. Ensure Firestore security rules allow writes.
// 4. Check Firebase console to see if data is populated.
// 5. Comment out or remove the call to `seedDatabase` after it runs.
