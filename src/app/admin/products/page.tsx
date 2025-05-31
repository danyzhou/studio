
'use client';

import { useState, useEffect } from 'react';
import type { Product } from '@/types';
import { getAllProducts, getUniqueScentProfiles } from '@/lib/mock-data';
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
import { PlusCircle, Edit, ExternalLink, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(getAllProducts());
  }, []);

  const handleToggleActive = (productId: string) => {
    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, isActive: !p.isActive } : p
      )
    );
    console.log(`已切换产品 ${productId} 的激活状态（模拟操作）。新状态: ${!products.find(p => p.id === productId)?.isActive}`);
  };
  
  const handleStockChange = (productId: string, newStock: number) => {
     setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, stock: Math.max(0, newStock) } : p // Ensure stock is not negative
      )
    );
    console.log(`已将产品 ${productId} 的库存更改为 ${newStock}（模拟操作）。`);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">产品管理</h1>
          <p className="text-lg text-muted-foreground">
            添加、编辑和管理您的产品库存。
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/products/add">
            <PlusCircle className="mr-2 h-5 w-5" /> 添加新产品
          </Link>
        </Button>
      </header>

      <Alert variant="default" className="bg-accent/10 border-accent/50 text-accent-foreground">
        <AlertCircle className="h-4 w-4 !text-accent" />
        <AlertTitle className="text-accent">重要提示</AlertTitle>
        <AlertDescription>
          当前产品管理功能（包括库存、状态更改、添加和编辑）均基于前端模拟数据。所有更改将在页面刷新后丢失，不会被永久保存。完整的后台功能需要后端数据库支持。
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>产品列表</CardTitle>
          <CardDescription>
            查看和管理您商店中的所有产品。此处的库存和状态更改是模拟的，不会被持久化。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>名称</TableHead>
                <TableHead>品牌</TableHead>
                <TableHead className="text-right">价格</TableHead>
                <TableHead className="text-center w-[150px]">库存</TableHead>
                <TableHead className="text-center">状态</TableHead>
                <TableHead className="text-right">操作</TableHead>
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
                        aria-label={product.isActive ? '禁用产品' : '启用产品'}
                      />
                      <Label htmlFor={`active-switch-${product.id}`} className="sr-only">
                        {product.isActive ? '激活' : '禁用'}
                      </Label>
                       <Badge variant={product.isActive ? 'default' : 'destructive'}>
                        {product.isActive ? '激活' : '禁用'}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="sm" asChild title="编辑产品">
                      <Link href={`/admin/products/edit/${product.id}`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                     <Button variant="ghost" size="sm" asChild title="在网站上查看产品">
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
    </div>
  );
}
