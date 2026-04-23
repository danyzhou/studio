
import type { Product, NewProductData, Review, SiteSettings } from '@/types';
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
  setDoc,
  limit as firestoreLimit,
} from 'firebase/firestore';
import images from '@/app/lib/placeholder-images.json';

const PRODUCTS_COLLECTION = 'products';
const SETTINGS_COLLECTION = 'site_config';
const GLOBAL_SETTINGS_ID = 'global';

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
    reviews: (Array.isArray(data.reviews) ? data.reviews : []).map((r: any) => ({
      id: r.id || Math.random().toString(36).substr(2, 9),
      author: r.author || 'Anonymous',
      rating: typeof r.rating === 'number' ? r.rating : 0,
      comment: r.comment || '',
      date: r.date || new Date().toISOString(),
    })),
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
    const docRef = await addDoc(productsCollection, { ...productData, createdAt: new Date().toISOString() });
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

export const getSiteSettings = async (): Promise<SiteSettings> => {
  try {
    const settingsRef = doc(db, SETTINGS_COLLECTION, GLOBAL_SETTINGS_ID);
    const settingsSnap = await getDoc(settingsRef);
    if (settingsSnap.exists()) {
      return settingsSnap.data() as SiteSettings;
    }
  } catch (e) {
    console.error("Error getting settings", e);
  }
  return {
    heroTitle: "shibel",
    heroSubtitle: "Descubre tu fragancia insignia. Explora nuestra colección curada de perfumes exquisitos.",
    contactEmail: "info@shibel.com",
    contactPhone: "+34 123 456 789",
    shopAddress: "Calle del Aroma 123, Madrid",
    currency: "USD",
    whatsappNumber: "34123456789",
    whatsappMessage: "Hola! Quisiera más información sobre sus perfumes.",
  };
};

export const updateSiteSettings = async (settings: SiteSettings): Promise<boolean> => {
  try {
    const settingsRef = doc(db, SETTINGS_COLLECTION, GLOBAL_SETTINGS_ID);
    await setDoc(settingsRef, settings);
    return true;
  } catch (e) {
    console.error("Error updating settings", e);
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

const initialProductsData: Omit<Product, 'id'>[] = [
  {
    name: 'Ephemeral Bloom',
    brand: 'shibel Signature',
    description: 'A delicate floral scent with a hint of morning dew.',
    longDescription: 'Ephemeral Bloom captures the fleeting beauty of a spring garden at dawn.',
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
    brand: 'Arid Essence',
    description: 'Warm amber and smoky oud transport you to desert dunes.',
    price: 120.00,
    imageUrl: images.p2,
    imageHint: 'desert perfume',
    scentProfile: ['Oriental', 'Woody'],
    topNotes: ['Saffron', 'Cardamom'],
    heartNotes: ['Rose', 'Patchouli'],
    baseNotes: ['Oud', 'Amber', 'Vanilla'],
    stock: 8,
    isActive: true,
    reviews: []
  },
  {
    name: 'Kyoto Tea',
    brand: 'Zen Fragrances',
    description: 'A calming blend of green tea, citrus, and light woods.',
    price: 65.50,
    imageUrl: images.p3,
    imageHint: 'tea perfume',
    scentProfile: ['Fresh', 'Green', 'Aromatic'],
    topNotes: ['Lemon', 'Mandarin'],
    heartNotes: ['Green Tea', 'Jasmine'],
    baseNotes: ['Cedarwood', 'Musk'],
    stock: 20,
    isActive: true,
    reviews: []
  }
];

export const seedDatabase = async (): Promise<boolean> => {
  try {
    const productsCollection = collection(db, PRODUCTS_COLLECTION);
    const currentDocs = await getDocs(query(productsCollection, firestoreLimit(1)));
    if (!currentDocs.empty) return false;
    for (const product of initialProductsData) {
      await addDoc(productsCollection, { ...product, createdAt: new Date().toISOString() });
    }
    return true;
  } catch (error) {
    console.error("Error seeding database:", error);
    return false;
  }
};
