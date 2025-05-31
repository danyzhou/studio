
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Product } from '@/types';
import { getAllProducts, updateProductStock, toggleProductActive } from '@/lib/mock-data';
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
import { useToast } from '@/hooks/use-toast';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const { toast } = useToast();

  const fetchProducts = useCallback(() => {
    setProducts(getAllProducts());
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleToggleActive = (productId: string) => {
    const updatedProduct = toggleProductActive(productId);
    if (updatedProduct) {
      fetchProducts(); // Refresh product list
      toast({
        title: "产品状态已更新",
        description: `产品 "${updatedProduct.name}" 的状态已切换为 ${updatedProduct.isActive ? '激活' : '禁用'}。`,
      });
    } else {
       toast({
        title: "操作失败",
        description: "无法更新产品状态。",
        variant: "destructive",
      });
    }
  };
  
  const handleStockChange = (productId: string, newStockValue: string) => {
     const newStock = parseInt(newStockValue, 10);
     if (isNaN(newStock)) {
       toast({
        title: "无效输入",
        description: "请输入有效的库存数量。",
        variant: "destructive",
      });
       return;
     }
    const updatedProduct = updateProductStock(productId, newStock);
     if (updatedProduct) {
      // Update local state immediately for better UX, then fetch to ensure consistency
      setProducts(prevProducts =>
        prevProducts.map(p =>
          p.id === productId ? { ...p, stock: updatedProduct.stock } : p
        )
      );
      // fetchProducts(); // Re-fetch to ensure data consistency if needed, or rely on direct update
      toast({
        title: "库存已更新",
        description: `产品 "${updatedProduct.name}" 的库存已更新为 ${updatedProduct.stock}。`,
      });
    } else {
       toast({
        title: "操作失败",
        description: "无法更新产品库存。",
        variant: "destructive",
      });
    }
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
          产品管理功能（库存、状态更改、添加和编辑）现在会影响当前会话中的数据。但是，这些更改在页面刷新或关闭浏览器后将会丢失，因为它们未连接到永久数据库。
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>产品列表</CardTitle>
          <CardDescription>
            查看和管理您商店中的所有产品。库存和状态更改将在当前会话中保留。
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
                     <Input 
                        type="number"
                        defaultValue={product.stock} // Use defaultValue for inputs not controlled by react-hook-form
                        onBlur={(e) => handleStockChange(product.id, e.target.value)}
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
