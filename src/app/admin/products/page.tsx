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
import { PlusCircle, Edit, Trash2, Loader2, ArrowLeft, RefreshCcw, AlertTriangle } from 'lucide-react';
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
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline text-4xl font-bold">商品库存中心</h1>
          <p className="text-lg text-muted-foreground">直接管理价格、修改库存或批量控制商品可见性。</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" onClick={fetchProducts} className="rounded-xl border-dashed">
            <RefreshCcw className="mr-2 h-4 w-4" /> 刷新
          </Button>
          <Button asChild className="rounded-xl shadow-lg shadow-primary/20">
            <Link href="/admin/products/add">
              <PlusCircle className="mr-2 h-5 w-5" /> 发布新香水
            </Link>
          </Button>
        </div>
      </header>

      <Card className="border-none shadow-xl">
        <CardHeader className="border-b bg-muted/20">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>库存明细 ({products.length} 款商品)</CardTitle>
              <CardDescription>提示：库存少于 10 件的商品会显示黄色警告标识。</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-32 space-y-4">
               <Loader2 className="h-10 w-10 animate-spin text-primary" />
               <p className="text-sm text-muted-foreground animate-pulse">正在同步数据库...</p>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead className="font-bold">商品/品牌</TableHead>
                  <TableHead className="text-right font-bold">价格 ($)</TableHead>
                  <TableHead className="text-center w-32 font-bold">实时库存</TableHead>
                  <TableHead className="text-center font-bold">当前状态</TableHead>
                  <TableHead className="text-right font-bold px-6">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id} className="hover:bg-muted/10 transition-colors">
                    <TableCell>
                      <div className="font-bold text-lg">{product.name}</div>
                      <div className="text-xs text-muted-foreground uppercase tracking-widest">{product.brand}</div>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-mono font-bold text-accent">${product.price.toFixed(2)}</span>
                    </TableCell>
                    <TableCell>
                       <div className="flex items-center justify-center gap-2">
                          <Input 
                            type="number"
                            defaultValue={product.stock}
                            onBlur={(e) => handleStockChange(product.id, e.target.value)}
                            className={cn(
                              "w-20 text-center font-bold",
                              product.stock < 10 ? "border-amber-500 bg-amber-50" : ""
                            )}
                            min="0"
                          />
                          {product.stock < 10 && <AlertTriangle className="h-4 w-4 text-amber-600 animate-bounce" title="库存紧张" />}
                       </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-3">
                        <Switch checked={product.isActive} onCheckedChange={() => handleToggleActive(product.id, product.isActive)} />
                        <Badge className="min-w-16 flex justify-center" variant={product.isActive ? "default" : "secondary"}>
                          {product.isActive ? "上架中" : "已下架"}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right px-6 space-x-2">
                      <Button variant="ghost" size="sm" className="hover:text-primary hover:bg-primary/5" asChild title="编辑详情">
                        <Link href={`/admin/products/edit/${product.id}`}><Edit className="h-5 w-5" /></Link>
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="hover:text-destructive hover:bg-destructive/5" title="永久删除">
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="rounded-2xl">
                          <AlertDialogHeader>
                            <AlertDialogTitle>确认永久删除？</AlertDialogTitle>
                            <AlertDialogDescription className="text-base">
                              您即将删除 <span className="font-bold text-foreground">"{product.name}"</span>。此操作将从云端数据库彻底移除该商品的所有信息，且无法撤销。
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="rounded-xl">取消</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(product.id)} className="bg-destructive hover:bg-destructive/90 rounded-xl">确认删除</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))}
                {products.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-20 text-muted-foreground italic">
                      暂无商品数据，请点击右上角发布您的第一款香水。
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
      
      <div className="flex justify-start">
        <Button variant="link" className="text-muted-foreground hover:text-primary" asChild>
          <Link href="/admin/dashboard"><ArrowLeft className="mr-2 h-4 w-4" /> 返回控制面板主页</Link>
        </Button>
      </div>
    </div>
  );
}
