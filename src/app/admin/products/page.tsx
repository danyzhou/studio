
'use client';

import { useState, useEffect } from 'react';
import type { Product } from '@/types';
import { getAllProducts } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { PlusCircle, Edit, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AdminProductsPage() {
  // In a real app, products would be fetched from an API
  // and mutations would be sent back to the API.
  // For this prototype, we use mock data and simulate state changes.
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(getAllProducts());
  }, []);

  const handleToggleActive = (productId: string) => {
    // Simulate toggling isActive status.
    // In a real app, this would be an API call.
    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, isActive: !p.isActive } : p
      )
    );
    console.log(`Toggled active status for product ${productId}. New status: ${!products.find(p => p.id === productId)?.isActive}`);
    // Here you would typically show a toast notification.
  };
  
  const handleStockChange = (productId: string, newStock: number) => {
    // Simulate stock change.
    // In a real app, this would be an API call.
     setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, stock: newStock } : p
      )
    );
    console.log(`Changed stock for product ${productId} to ${newStock}.`);
  };


  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">Manage Products</h1>
          <p className="text-lg text-muted-foreground">
            Add, edit, and manage your product inventory.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/products/add">
            <PlusCircle className="mr-2 h-5 w-5" /> Add New Product
          </Link>
        </Button>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Product List</CardTitle>
          <CardDescription>
            View and manage all products in your store. Stock changes here are simulated and not persisted.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Brand</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-center w-[150px]">Stock</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.brand}</TableCell>
                  <TableCell className="text-right">${product.price.toFixed(2)}</TableCell>
                  <TableCell className="text-center">
                     <input 
                        type="number"
                        value={product.stock}
                        onChange={(e) => handleStockChange(product.id, parseInt(e.target.value, 10))}
                        className="w-20 p-1 border rounded-md text-center bg-input text-foreground"
                        min="0"
                     />
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center space-x-2">
                       <Switch
                        id={`active-switch-${product.id}`}
                        checked={product.isActive}
                        onCheckedChange={() => handleToggleActive(product.id)}
                        aria-label={product.isActive ? 'Disable product' : 'Enable product'}
                      />
                      <Label htmlFor={`active-switch-${product.id}`} className="sr-only">
                        {product.isActive ? 'Active' : 'Disabled'}
                      </Label>
                       <Badge variant={product.isActive ? 'default' : 'destructive'}>
                        {product.isActive ? 'Active' : 'Disabled'}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="sm" asChild title="Edit Product">
                      <Link href={`/admin/products/edit/${product.id}`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                     <Button variant="ghost" size="sm" asChild title="View Product on Site">
                      <Link href={`/products/${product.id}`} target="_blank">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <p className="text-xs text-muted-foreground text-center pt-4">
        Product management functionalities like adding, editing, and image uploads are currently placeholders or simulated. True data persistence requires backend integration.
      </p>
    </div>
  );
}
