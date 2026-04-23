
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
import { PlusCircle, Edit, Trash2, Loader2, ArrowLeft, RefreshCcw, AlertTriangle, Search } from 'lucide-react';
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
import { cn } from '@/lib/utils';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      const fetchedProducts = await getAllProducts();
      setProducts(fetchedProducts);
      setFilteredProducts(fetchedProducts);
    } catch (error) {
      toast({ title: "加载失败", description: "无法从数据库加载产品。", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    const results = products.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(results);
  }, [searchTerm, products]);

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
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold">商品库存中心</h1>
          <p className="text-muted-foreground text-sm sm:text-base">直接管理价格、修改库存或批量控制商品可见性。</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" onClick={fetchProducts} className="flex-1 md:flex-none rounded-xl border-dashed">
            <RefreshCcw className="mr-2 h-4 w-4" /> 刷新
          </Button>
          <Button asChild className="flex-1 md:flex-none rounded-xl shadow-lg shadow-primary/20">
            <Link href="/admin/products/add">
              <PlusCircle className="mr-2 h-5 w-5" /> 发布商品
            </Link>
          </Button>
        </div>
      </header>

      <div className="flex items-center space-x-2 bg-card p-3 rounded-xl border border-dashed mb-4">
        <Search className="h-5 w-5 text-muted-foreground ml-2" />
        <Input 
          placeholder="快速搜索商品或品牌..." 
          className="border-none bg-transparent focus-visible:ring-0 text-base"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Card className="border-none shadow-xl overflow-hidden">
        <CardHeader className="border-b bg-muted/20 p-4 sm:p-6">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-lg sm:text-xl">库存明细 ({filteredProducts.length} 款)</CardTitle>
              <CardDescription className="hidden sm:block">库存少于 10 件的商品会显示黄色警告标识。</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
               <Loader2 className="h-8 w-8 animate-spin text-primary" />
               <p className="text-sm text-muted-foreground animate-pulse">正在同步数据库...</p>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead className="font-bold min-w-[150px]">商品/品牌</TableHead>
                  <TableHead className="text-right font-bold">价格</TableHead>
                  <TableHead className="text-center font-bold">库存</TableHead>
                  <TableHead className="text-center font-bold">状态</TableHead>
                  <TableHead className="text-right font-bold pr-6">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id} className="hover:bg-muted/10 transition-colors">
                    <TableCell>
                      <div className="font-bold text-base">{product.name}</div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-widest">{product.brand}</div>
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
                              "w-16 h-8 text-center font-bold text-xs p-1",
                              product.stock < 10 ? "border-amber-500 bg-amber-50" : ""
                            )}
                            min="0"
                          />
                          {product.stock < 10 && <AlertTriangle className="h-3 w-3 text-amber-600 hidden sm:block" title="库存紧张" />}
                       </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        <Switch checked={product.isActive} onCheckedChange={() => handleToggleActive(product.id, product.isActive)} className="scale-75 sm:scale-100" />
                        <Badge className="hidden sm:flex min-w-16 justify-center scale-75" variant={product.isActive ? "default" : "secondary"}>
                          {product.isActive ? "上架" : "下架"}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-1 sm:gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary hover:bg-primary/5" asChild>
                          <Link href={`/admin/products/edit/${product.id}`}><Edit className="h-4 w-4" /></Link>
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive hover:bg-destructive/5">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="rounded-2xl w-[90vw] max-w-md">
                            <AlertDialogHeader>
                              <AlertDialogTitle>确认永久删除？</AlertDialogTitle>
                              <AlertDialogDescription>
                                您即将删除 <span className="font-bold text-foreground">"{product.name}"</span>。此操作不可撤销。
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel className="rounded-xl">取消</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete(product.id)} className="bg-destructive hover:bg-destructive/90 rounded-xl">确认删除</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredProducts.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-20 text-muted-foreground italic">
                      暂无匹配的商品数据。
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
          <Link href="/admin/dashboard"><ArrowLeft className="mr-2 h-4 w-4" /> 返回控制面板</Link>
        </Button>
      </div>
    </div>
  );
}
