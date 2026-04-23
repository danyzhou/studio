
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Product } from '@/types';
import { getAllProducts, updateProductStock, toggleProductActive, deleteProduct } from '@/lib/mock-data';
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
import Link from 'next/link';
import { PlusCircle, Edit, ExternalLink, Trash2, Loader2, ArrowLeft, RefreshCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
  const { toast } = useToast();

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      const fetchedProducts = await getAllProducts();
      setProducts(fetchedProducts);
    } catch (error) {
      toast({ title: "加载失败", description: "无法从数据库加载产品。", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleToggleActive = async (productId: string, currentIsActive: boolean) => {
    const updated = await toggleProductActive(productId, currentIsActive);
    if (updated) {
      setProducts(prev => prev.map(p => p.id === productId ? { ...p, isActive: !currentIsActive } : p));
      toast({ title: "状态已更新", description: updated.isActive ? "产品已上架" : "产品已下架" });
    }
  };
  
  const handleStockChange = async (productId: string, newStock: string) => {
     const stockNum = parseInt(newStock, 10);
     if (isNaN(stockNum) || stockNum < 0) return;
     
     const updated = await updateProductStock(productId, stockNum);
     if (updated) {
       toast({ title: "库存已更新", description: `当前库存: ${stockNum}` });
       setProducts(prev => prev.map(p => p.id === productId ? { ...p, stock: stockNum } : p));
     }
  };

  const handleDelete = async (productId: string) => {
    const success = await deleteProduct(productId);
    if (success) {
      toast({ title: "已删除", description: "产品已永久从数据库移除。" });
      fetchProducts();
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">商品库存管理</h1>
          <p className="text-lg text-muted-foreground">在这里您可以调整价格、修改库存或批量上下架商品。</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" onClick={fetchProducts}>
            <RefreshCcw className="mr-2 h-4 w-4" /> 刷新数据
          </Button>
          <Button asChild>
            <Link href="/admin/products/add">
              <PlusCircle className="mr-2 h-5 w-5" /> 发布新香水
            </Link>
          </Button>
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>全部商品 ({products.length})</CardTitle>
          <CardDescription>直接在表格中修改库存，点击编辑进入详情修改。</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>商品名称</TableHead>
                  <TableHead>品牌</TableHead>
                  <TableHead className="text-right">价格</TableHead>
                  <TableHead className="text-center w-32">库存数量</TableHead>
                  <TableHead className="text-center">状态</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell className="text-muted-foreground">{product.brand}</TableCell>
                    <TableCell className="text-right font-bold text-accent">${product.price.toFixed(2)}</TableCell>
                    <TableCell className="text-center">
                       <Input 
                          type="number"
                          defaultValue={product.stock}
                          onBlur={(e) => handleStockChange(product.id, e.target.value)}
                          className="w-20 mx-auto text-center"
                          min="0"
                       />
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Switch checked={product.isActive} onCheckedChange={() => handleToggleActive(product.id, product.isActive)} />
                        <Badge variant={product.isActive ? "default" : "secondary"}>{product.isActive ? "上架中" : "已下架"}</Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/admin/products/edit/${product.id}`}><Edit className="h-4 w-4" /></Link>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive" size="sm"><Trash2 className="h-4 w-4" /></Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>确定要删除吗？</AlertDialogTitle>
                            <AlertDialogDescription>此操作无法撤销，"{product.name}" 的所有数据将从数据库中移除。</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>取消</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(product.id)}>确认删除</AlertDialogAction>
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
      <div className="flex justify-start">
        <Button variant="ghost" asChild>
          <Link href="/admin/dashboard"><ArrowLeft className="mr-2 h-4 w-4" /> 返回仪表盘</Link>
        </Button>
      </div>
    </div>
  );
}
