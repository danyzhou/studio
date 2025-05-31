
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Product } from '@/types';
import { getAllProducts, updateProductStock, toggleProductActive, deleteProduct } from '@/lib/mock-data'; // Assuming deleteProduct is added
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
import { PlusCircle, Edit, ExternalLink, AlertCircle, Trash2, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from '@/components/ui/input';


export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      const fetchedProducts = await getAllProducts();
      setProducts(fetchedProducts);
    } catch (error) {
      console.error("Failed to fetch products:", error);
      toast({
        title: "获取产品失败",
        description: "无法从数据库加载产品列表。",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleToggleActive = async (productId: string, currentIsActive: boolean) => {
    const originalProducts = [...products];
    const optimisticUpdate = products.map(p => p.id === productId ? {...p, isActive: !currentIsActive} : p);
    setProducts(optimisticUpdate);

    const updatedProduct = await toggleProductActive(productId, currentIsActive);
    if (updatedProduct) {
      fetchProducts(); 
      toast({
        title: "产品状态已更新",
        description: `产品 "${updatedProduct.name}" 的状态已切换为 ${updatedProduct.isActive ? '激活' : '禁用'}。`,
      });
    } else {
      setProducts(originalProducts);
      toast({
        title: "操作失败",
        description: "无法更新产品状态。",
        variant: "destructive",
      });
    }
  };
  
  const handleStockChange = async (productId: string, newStockValue: string, currentName: string) => {
     const newStock = parseInt(newStockValue, 10);
     if (isNaN(newStock) || newStock < 0) {
       toast({
        title: "无效输入",
        description: "请输入有效的非负库存数量。",
        variant: "destructive",
      });
       fetchProducts(); // Revert to original stock from DB if input is bad
       return;
     }
    
    const originalProducts = [...products];
    const optimisticUpdate = products.map(p => p.id === productId ? {...p, stock: newStock} : p);
    setProducts(optimisticUpdate);

    const updatedProduct = await updateProductStock(productId, newStock);
     if (updatedProduct) {
      // fetchProducts(); // Re-fetch to ensure data consistency or rely on optimistic update
      toast({
        title: "库存已更新",
        description: `产品 "${updatedProduct.name || currentName}" 的库存已更新为 ${updatedProduct.stock}。`,
      });
    } else {
      setProducts(originalProducts);
      toast({
        title: "操作失败",
        description: "无法更新产品库存。",
        variant: "destructive",
      });
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    setIsDeleting(true);
    const success = await deleteProduct(productId);
    if (success) {
      toast({
        title: "产品已删除",
        description: "产品已成功从数据库中删除。",
      });
      fetchProducts(); // Refresh list
    } else {
      toast({
        title: "删除失败",
        description: "无法删除产品。",
        variant: "destructive",
      });
    }
    setIsDeleting(false);
  };


  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">产品管理</h1>
          <p className="text-lg text-muted-foreground">
            添加、编辑和管理您的产品库存 (数据将持久化到Firestore)。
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
        <AlertTitle className="text-accent">重要提示：Firebase Firestore 集成</AlertTitle>
        <AlertDescription>
          产品管理功能现在会直接与您的 Firebase Firestore 数据库交互。所有更改（添加、编辑、删除、库存、状态）都将是持久的。请确保您已正确配置 Firebase 并在 `.env.local` 文件中设置了您的 Firebase 项目凭据。同时，为生产环境配置 Firestore 安全规则至关重要。
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>产品列表</CardTitle>
          <CardDescription>
            查看和管理您商店中的所有产品。
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center items-center py-10">
              <Loader2 className="mr-2 h-8 w-8 animate-spin text-primary" />
              <p className="text-muted-foreground">正在从 Firestore 加载产品...</p>
            </div>
          ) : products.length === 0 ? (
             <p className="text-center text-muted-foreground py-10">数据库中暂无产品。请添加新产品。</p>
          ) : (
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
                          defaultValue={product.stock}
                          onBlur={(e) => handleStockChange(product.id, e.target.value, product.name)}
                          className="w-20 p-1 border rounded-md text-center bg-input text-foreground"
                          min="0"
                       />
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center space-x-2">
                         <Switch
                          id={`active-switch-${product.id}`}
                          checked={product.isActive}
                          onCheckedChange={() => handleToggleActive(product.id, product.isActive)}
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
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive" size="sm" title="删除产品" disabled={isDeleting}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>确认删除？</AlertDialogTitle>
                            <AlertDialogDescription>
                              此操作无法撤销。这将从数据库中永久删除产品 "{product.name}"。
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>取消</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteProduct(product.id)} disabled={isDeleting}>
                              {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                              删除
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
