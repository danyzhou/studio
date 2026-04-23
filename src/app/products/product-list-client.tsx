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
import { XIcon, Search, Filter, LayoutGrid } from 'lucide-react';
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
        }
    }
  }, [initialProducts]);

  useEffect(() => {
    const initialProfileQuery = searchParams.get('filter_scentProfile');
    if (initialProfileQuery) {
      const decodedProfile = decodeURIComponent(initialProfileQuery);
      if (allScentProfiles.includes(decodedProfile)) {
        setSelectedScentProfiles([decodedProfile]);
      }
    }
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
    setPriceRange([0, maxPrice]);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Filters Sidebar */}
      <aside className="lg:w-1/4 space-y-6 p-6 bg-card border rounded-2xl shadow-sm h-fit">
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-2xl flex items-center gap-2">
            <Filter className="h-5 w-5 text-accent"/> Filtros
          </h3>
          {(searchTerm || selectedBrand !== 'all' || selectedScentProfiles.length > 0) && (
            <Button onClick={resetFilters} variant="ghost" size="sm" className="text-xs h-7 px-2">
              Limpiar
            </Button>
          )}
        </div>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="search" className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Buscar Fragancia</Label>
            <div className="relative">
              <Input
                id="search"
                type="text"
                placeholder="Nombre o marca..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-11"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="brand" className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Marca</Label>
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger id="brand" className="h-11">
                <SelectValue placeholder="Todas las marcas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las marcas</SelectItem>
                {brands.map(brand => (
                  <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Perfiles de Aroma</Label>
            <div className="mt-2 space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              {allScentProfiles.map(profile => (
                <div key={profile} className="flex items-center space-x-2 py-1">
                  <Checkbox
                    id={`profile-${profile}`}
                    checked={selectedScentProfiles.includes(profile)}
                    onCheckedChange={() => handleScentProfileChange(profile)}
                  />
                  <Label htmlFor={`profile-${profile}`} className="text-sm font-medium cursor-pointer flex-grow">{profile}</Label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-4 pt-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="price-range" className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Rango de Precio</Label>
              <span className="text-xs font-bold text-accent">${priceRange[0]} - ${priceRange[1]}</span>
            </div>
            <Slider
                id="price-range"
                min={0}
                max={maxPrice}
                step={1}
                value={priceRange}
                onValueChange={(value) => setPriceRange(value as [number, number])}
            />
          </div>
        </div>

        <Button onClick={resetFilters} variant="outline" className="w-full mt-4 rounded-xl border-dashed border-2 hover:bg-accent/5 hover:border-accent/50 hover:text-accent">
          <XIcon className="mr-2 h-4 w-4" /> Restaurar Todo
        </Button>
      </aside>

      {/* Product Grid */}
      <main className="lg:w-3/4">
        <div className="mb-6 flex justify-between items-center bg-muted/30 p-4 rounded-xl border border-dashed">
          <p className="text-sm text-muted-foreground">
            Mostrando <span className="font-bold text-foreground">{filteredProducts.length}</span> productos
          </p>
          <div className="flex items-center gap-2">
            <LayoutGrid className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs font-medium">Cuadrícula estándar</span>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-card border rounded-3xl border-dashed">
            <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-muted-foreground opacity-50" />
            </div>
            <p className="text-xl font-bold mb-2">No se encontraron resultados</p>
            <p className="text-muted-foreground max-w-xs mx-auto mb-6">
              Intenta ajustar tus filtros o buscar algo diferente.
            </p>
            <Button onClick={resetFilters} variant="link" className="text-accent font-bold">
              Eliminar todos los filtros
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
