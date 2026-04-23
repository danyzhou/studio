import { getAllProducts, getUniqueBrands, getUniqueScentProfiles } from '@/lib/mock-data';
import ProductListClient from './product-list-client';
import { unstable_noStore as noStore } from 'next/cache';

export default async function ProductsPage() {
  noStore(); 

  const products = await getAllProducts();
  const brands = await getUniqueBrands();
  const scentProfiles = await getUniqueScentProfiles();

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-5xl font-bold mb-4">Nuestra Colección</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explora nuestra selección de fragancias finas. Usa los filtros para encontrar tu pareja perfecta.
        </p>
      </header>
      <ProductListClient initialProducts={products} brands={brands} scentProfiles={scentProfiles} />
    </div>
  );
}