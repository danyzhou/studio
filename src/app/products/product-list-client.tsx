
'use client';

import type { Product } from '@/types';
import { useState, useMemo, useEffect } from 'react';
import ProductCard from '@/components/products/product-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from "@/components/ui/slider"
import { Button } from '@/components/ui/button';
import { XIcon, Search, Filter } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { productCategories } from '@/lib/mock-data'; 

interface ProductListClientProps {
  initialProducts: Product[];
  brands: string[];
  scentProfiles: string[];
}

const NEW_DEFAULT_MAX_PRICE = 500;

export default function ProductListClient({ initialProducts, brands, scentProfiles: allScentProfiles }: ProductListClientProps) {
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedScentProfiles, setSelectedScentProfiles] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, NEW_DEFAULT_MAX_PRICE]);
  const [maxPrice, setMaxPrice] = useState(NEW_DEFAULT_MAX_PRICE);

  useEffect(() => {
    if (initialProducts && initialProducts.length > 0) {
        const prices = initialProducts.filter(p => p && typeof p.price === 'number').map(p => p.price);
        if (prices.length > 0) {
          const min = Math.floor(Math.min(0, ...prices));
          const max = Math.ceil(Math.max(NEW_DEFAULT_MAX_PRICE, ...prices));
          setPriceRange([min, max]);
          setMaxPrice(max);
        } else {
          setPriceRange([0, NEW_DEFAULT_MAX_PRICE]);
          setMaxPrice(NEW_DEFAULT_MAX_PRICE);
        }
    } else {
        setPriceRange([0, NEW_DEFAULT_MAX_PRICE]);
        setMaxPrice(NEW_DEFAULT_MAX_PRICE);
    }
  }, [initialProducts]);

  useEffect(() => {
    const initialProfileQuery = searchParams.get('filter_scentProfile');
    const initialCategoryQuery = searchParams.get('filter_category');

    let profilesToSet: string[] = [];

    if (initialProfileQuery) {
      const decodedProfile = decodeURIComponent(initialProfileQuery);
      if (allScentProfiles.includes(decodedProfile)) {
        profilesToSet.push(decodedProfile);
      }
    }
    
    if (initialCategoryQuery) {
      const decodedCategoryName = decodeURIComponent(initialCategoryQuery);
      const category = productCategories.find(cat => cat.name === decodedCategoryName);
      if (category) {
        // Add category profiles, ensuring no duplicates and all are valid
        const validCategoryProfiles = category.profiles.filter(p => allScentProfiles.includes(p));
        profilesToSet = [...new Set([...profilesToSet, ...validCategoryProfiles])];
      }
    }
    
    if (profilesToSet.length > 0) {
        setSelectedScentProfiles(prev => {
            const newProfiles = [...new Set([...prev, ...profilesToSet])];
            return newProfiles.filter(p => allScentProfiles.includes(p)); // Final check
        });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, allScentProfiles]);

  const filteredProducts = useMemo(() => {
    return initialProducts.filter(product => {
      if (!product) return false; 

      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand;
      
      const matchesScentProfile = selectedScentProfiles.length === 0 ||
                                  (product.scentProfile && product.scentProfile.some(p => selectedScentProfiles.includes(p)));

      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      
      return product.isActive && matchesSearch && matchesBrand && matchesScentProfile && matchesPrice;
    });
  }, [searchTerm, selectedBrand, selectedScentProfiles, priceRange, initialProducts]);

  const handleScentProfileChange = (profile: string) => {
    setSelectedScentProfiles(prev =>
      prev.includes(profile) ? prev.filter(p => p !== profile) : [...prev, profile]
    );
  };
  
  const resetFilters = () => {
    setSearchTerm('');
    setSelectedBrand('all');
    setSelectedScentProfiles([]);
    if (initialProducts && initialProducts.length > 0) {
        const prices = initialProducts.filter(p => p && typeof p.price === 'number').map(p => p.price);
        if (prices.length > 0) {
          const min = Math.floor(Math.min(0, ...prices));
          const max = Math.ceil(Math.max(NEW_DEFAULT_MAX_PRICE, ...prices));
          setPriceRange([min, max]);
        } else {
           setPriceRange([0, NEW_DEFAULT_MAX_PRICE]);
        }
    } else {
        setPriceRange([0, NEW_DEFAULT_MAX_PRICE]);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Filters Sidebar */}
      <aside className="lg:w-1/4 space-y-6 p-6 bg-card rounded-lg shadow-lg">
        <h3 className="font-headline text-2xl flex items-center"><Filter className="mr-2 h-6 w-6 text-accent"/>Filters</h3>
        
        <div>
          <Label htmlFor="search" className="font-semibold">Search</Label>
          <div className="relative mt-1">
            <Input
              id="search"
              type="text"
              placeholder="Search by name or brand..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          </div>
        </div>

        <div>
          <Label htmlFor="brand" className="font-semibold">Brand</Label>
          <Select value={selectedBrand} onValueChange={setSelectedBrand}>
            <SelectTrigger id="brand" className="mt-1">
              <SelectValue placeholder="Select brand" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Brands</SelectItem>
              {brands.map(brand => (
                <SelectItem key={brand} value={brand}>{brand}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="font-semibold">Scent Profile</Label>
          <div className="mt-2 space-y-2 max-h-60 overflow-y-auto">
            {allScentProfiles.map(profile => (
              <div key={profile} className="flex items-center space-x-2">
                <Checkbox
                  id={`profile-${profile}`}
                  checked={selectedScentProfiles.includes(profile)}
                  onCheckedChange={() => handleScentProfileChange(profile)}
                />
                <Label htmlFor={`profile-${profile}`} className="font-normal">{profile}</Label>
              </div>
            ))}
          </div>
        </div>
        
        <div>
            <Label htmlFor="price-range" className="font-semibold">Price Range</Label>
            <Slider
                id="price-range"
                min={0}
                max={maxPrice}
                step={5}
                value={priceRange}
                onValueChange={(value) => setPriceRange(value as [number, number])}
                className="mt-2"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-1">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
            </div>
        </div>

        <Button onClick={resetFilters} variant="outline" className="w-full">
          <XIcon className="mr-2 h-4 w-4" /> Reset Filters
        </Button>
      </aside>

      {/* Product Grid */}
      <main className="lg:w-3/4">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">No products match your current filters.</p>
            <Button onClick={resetFilters} variant="link" className="mt-4">Clear all filters</Button>
          </div>
        )}
      </main>
    </div>
  );
}
