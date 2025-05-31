
import { getAllProducts, getUniqueBrands, getUniqueScentProfiles } from '@/lib/mock-data';
import ProductListClient from './product-list-client';
import { unstable_noStore as noStore } from 'next/cache';


export default async function ProductsPage() {
  noStore(); // Opt out of caching for this page as product data is dynamic

  // Fetch data directly in the Server Component
  const products = await getAllProducts();
  const brands = await getUniqueBrands(); // Assuming these are also async now
  const scentProfiles = await getUniqueScentProfiles(); // Assuming these are also async now

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-5xl font-bold mb-4">Our Collection</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse through our handpicked selection of fine fragrances. Use the filters to find your perfect match.
        </p>
      </header>
      {/* Pass fetched data to the Client Component */}
      <ProductListClient initialProducts={products} brands={brands} scentProfiles={scentProfiles} />
    </div>
  );
}
