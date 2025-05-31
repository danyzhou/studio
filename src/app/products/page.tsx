import { getAllProducts, getUniqueBrands, getUniqueScentProfiles } from '@/lib/mock-data';
import ProductListClient from './product-list-client';

export default function ProductsPage() {
  const products = getAllProducts();
  const brands = getUniqueBrands();
  const scentProfiles = getUniqueScentProfiles();

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-5xl font-bold mb-4">Our Collection</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse through our handpicked selection of fine fragrances. Use the filters to find your perfect match.
        </p>
      </header>
      <ProductListClient initialProducts={products} brands={brands} scentProfiles={scentProfiles} />
    </div>
  );
}
