
'use client';

import { useEffect, useState, useCallback } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { getProductById as apiGetProductById, getUniqueScentProfiles as apiGetUniqueScentProfiles, updateProduct as apiUpdateProduct } from '@/lib/mock-data';
import type { Product } from '@/types';
import { ArrowLeft, UploadCloud, AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const productSchema = z.object({
  name: z.string().min(3, { message: '产品名称至少需要3个字符。' }),
  brand: z.string().min(2, { message: '品牌名称至少需要2个字符。' }),
  description: z.string().min(10, { message: '简短描述至少需要10个字符。' }),
  longDescription: z.string().optional(),
  price: z.coerce.number().min(0.01, { message: '价格必须大于0。' }),
  stock: z.coerce.number().int().min(0, { message: '库存不能为负数。' }),
  scentProfile: z.array(z.string()).min(1, { message: '至少选择一个香型。' }),
  topNotes: z.string().optional(),
  heartNotes: z.string().optional(),
  baseNotes: z.string().optional(),
  ingredients: z.string().optional(),
  imageHint: z.string().max(50, { message: '图片提示最多50个字符。' }).optional(),
  isActive: z.boolean().default(true),
});

type ProductFormValues = z.infer<typeof productSchema>;

const stringToArray = (str: string | undefined): string[] | undefined => {
  if (!str || str.trim() === '') return undefined;
  const arr = str.split(',').map(s => s.trim()).filter(s => s.length > 0);
  return arr.length > 0 ? arr : undefined;
};

const arrayToString = (arr: string[] | undefined): string => {
  if (!arr || arr.length === 0) return '';
  return arr.join(', ');
};


export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingProduct, setIsFetchingProduct] = useState(true);
  const [fileName, setFileName] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [uniqueScentProfiles, setUniqueScentProfiles] = useState<string[]>([]);

  const productId = typeof params.id === 'string' ? params.id : '';

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
  });
  
  useEffect(() => {
    const fetchProfiles = async () => {
        const profiles = await apiGetUniqueScentProfiles();
        setUniqueScentProfiles(profiles);
    };
    fetchProfiles();
  }, []);

  const fetchProductData = useCallback(async () => {
    if (!productId) {
        setIsFetchingProduct(false);
        toast({
          title: '错误',
          description: '产品ID无效。',
          variant: 'destructive',
        });
        router.push('/admin/products');
        return;
    }
    setIsFetchingProduct(true);
    const fetchedProduct = await apiGetProductById(productId);
    if (fetchedProduct) {
      setProduct(fetchedProduct);
      form.reset({
        name: fetchedProduct.name,
        brand: fetchedProduct.brand,
        description: fetchedProduct.description,
        longDescription: fetchedProduct.longDescription || '',
        price: fetchedProduct.price,
        stock: fetchedProduct.stock,
        scentProfile: fetchedProduct.scentProfile || [],
        topNotes: arrayToString(fetchedProduct.topNotes),
        heartNotes: arrayToString(fetchedProduct.heartNotes),
        baseNotes: arrayToString(fetchedProduct.baseNotes),
        ingredients: arrayToString(fetchedProduct.ingredients),
        imageHint: fetchedProduct.imageHint || '',
        isActive: fetchedProduct.isActive,
      });
      setImageBase64(fetchedProduct.imageUrl); 
      if (fetchedProduct.imageUrl && !fetchedProduct.imageUrl.startsWith('data:')) {
          try {
              const url = new URL(fetchedProduct.imageUrl);
              const pathParts = url.pathname.split('/');
              setFileName(decodeURIComponent(pathParts[pathParts.length -1]) || '已上传图片');
          } catch (e) {
               setFileName('已上传图片'); 
          }
      } else if (fetchedProduct.imageUrl && fetchedProduct.imageUrl.startsWith('data:')) {
          setFileName('自定义图片预览');
      }
    } else {
      toast({
        title: '错误',
        description: '未找到指定的产品或无法从 Firestore 加载。',
        variant: 'destructive',
      });
      router.push('/admin/products');
    }
    setIsFetchingProduct(false);
  }, [productId, form, router, toast]);

  useEffect(() => {
    fetchProductData();
  }, [fetchProductData]);

  const onSubmit: SubmitHandler<ProductFormValues> = async (data) => {
    if (!product || !productId) return;
    setIsLoading(true);
    
    const productToUpdate: Partial<Omit<Product, 'id'>> = {
      name: data.name,
      brand: data.brand,
      description: data.description,
      longDescription: data.longDescription || undefined,
      price: data.price,
      stock: data.stock,
      scentProfile: data.scentProfile,
      topNotes: stringToArray(data.topNotes),
      heartNotes: stringToArray(data.heartNotes),
      baseNotes: stringToArray(data.baseNotes),
      ingredients: stringToArray(data.ingredients),
      imageUrl: imageBase64 || product.imageUrl,
      imageHint: data.imageHint || undefined,
      isActive: data.isActive,
    };
    
    try {
      const updatedProduct = await apiUpdateProduct(productId, productToUpdate);
      if (updatedProduct) {
        toast({
          title: '产品已更新',
          description: `产品 "${updatedProduct.name}" 已成功更新到 Firestore。`,
        });
        router.push('/admin/products');
      } else {
         throw new Error('Failed to update product in Firestore');
      }
    } catch (error) {
      toast({
        title: '更新失败',
        description: `更新产品时出错: ${error instanceof Error ? error.message : '未知错误'}`,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(file.type)) {
        toast({ title: '无效文件类型', description: '请上传 PNG, JPG, GIF, 或 WEBP 图片。', variant: 'destructive' });
        return;
      }
      if (file.size > 2 * 1024 * 1024) { 
        toast({ title: '文件过大', description: '图片大小不能超过 2MB。', variant: 'destructive' });
        return;
      }
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      if (product) {
        setImageBase64(product.imageUrl);
         if (product.imageUrl && !product.imageUrl.startsWith('data:')) {
            try {
                const url = new URL(product.imageUrl);
                const pathParts = url.pathname.split('/');
                setFileName(decodeURIComponent(pathParts[pathParts.length -1]) || '已上传图片');
            } catch (e) { setFileName('已上传图片'); }
        } else if (product.imageUrl && product.imageUrl.startsWith('data:')) {
            setFileName('自定义图片预览');
        } else {
            setFileName(null);
        }
      } else {
          setFileName(null);
          setImageBase64(null);
      }
    }
  };


  if (isFetchingProduct && productId) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="text-muted-foreground">正在从 Firestore 加载产品信息...</p>
      </div>
    );
  }

  if (!product && !isFetchingProduct) {
    return (
        <div className="space-y-8 p-4 md:p-8">
             <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>加载产品失败</AlertTitle>
                <AlertDescription>
                无法加载产品数据，可能产品ID无效或数据库连接问题。请返回产品列表。
                <Button variant="link" asChild className="mt-2">
                    <Link href="/admin/products">返回产品列表</Link>
                </Button>
                </AlertDescription>
            </Alert>
        </div>
    );
  }
  
  if (!product) return null; 

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">编辑产品: {form.getValues('name') || product.name}</h1>
          <p className="text-lg text-muted-foreground">修改以下表单以更新 Firestore 中的产品信息。</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/admin/products">
            <ArrowLeft className="mr-2 h-4 w-4" /> 返回产品列表
          </Link>
        </Button>
      </header>

       <Alert variant="default" className="bg-accent/10 border-accent/50 text-accent-foreground">
        <AlertCircle className="h-4 w-4 !text-accent" />
        <AlertTitle className="text-accent">Firestore 集成提示</AlertTitle>
        <AlertDescription>
          提交此表单将更新 Firebase Firestore 数据库中的产品数据。图片“上传”会存储Base64格式的图片。
        </AlertDescription>
      </Alert>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card>
            <CardHeader>
              <CardTitle>产品信息</CardTitle>
              <CardDescription>请修改产品的详细信息。</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>产品名称</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="brand"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>品牌</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>简短描述</FormLabel>
                    <FormControl>
                      <Textarea rows={3} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="longDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>详细描述 (可选)</FormLabel>
                    <FormControl>
                      <Textarea rows={5} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>价格 ($)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stock"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>库存数量</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormItem>
                <FormLabel>产品图片</FormLabel>
                <FormControl>
                  <div className="flex items-center justify-center w-full">
                    <Label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            {imageBase64 ? (
                                <img src={imageBase64} alt="图片预览" className="h-16 w-auto object-contain mb-2"/>
                            ) : (
                                <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                            )}
                            <p className="mb-1 text-sm text-muted-foreground">
                                <span className="font-semibold">点击更改图片</span> 或拖拽文件
                            </p>
                            <p className="text-xs text-muted-foreground">PNG, JPG, GIF, WEBP (最大 2MB)</p>
                             {fileName && <p className="text-xs text-accent mt-1">{fileName}</p>}
                        </div>
                        <Input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/gif, image/webp" />
                    </Label>
                  </div>
                </FormControl>
                <FormDescription>当前图片: {fileName || (product?.imageUrl && !product.imageUrl.startsWith('https://placehold.co') ? '已保存图片' : '未选择图片')}。选择新文件将替换预览并存储为Base64。</FormDescription>
                <FormMessage />
              </FormItem>
               <FormField
                control={form.control}
                name="imageHint"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>图片AI提示 (可选, 1-2个词)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>用于AI辅助生成图片的关键词，例如 "floral perfume"。</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="scentProfile"
                render={() => (
                  <FormItem>
                    <FormLabel>香型</FormLabel>
                    <FormDescription>选择一个或多个最能描述此产品的香型。</FormDescription>
                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pt-2">
                      {uniqueScentProfiles.length > 0 ? uniqueScentProfiles.map((profile) => (
                        <FormField
                          key={profile}
                          control={form.control}
                          name="scentProfile"
                          render={({ field }) => {
                            return (
                              <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(profile)}
                                    onCheckedChange={(checked) => {
                                      const currentProfiles = field.value || [];
                                      return checked
                                        ? field.onChange([...currentProfiles, profile])
                                        : field.onChange(
                                            currentProfiles.filter(
                                              (value) => value !== profile
                                            )
                                          );
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {profile}
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      )) : <p className="text-muted-foreground text-sm col-span-full">正在加载香型...</p>}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <h3 className="text-lg font-semibold pt-4 border-t mt-6">香调信息 (可选)</h3>
               <FormField
                control={form.control}
                name="topNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>前调</FormLabel>
                    <FormControl>
                      <Input placeholder="例如：Bergamot, Water Lily (用逗号分隔)" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="heartNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>中调</FormLabel>
                    <FormControl>
                      <Input placeholder="例如：Peony, Rose, Freesia (用逗号分隔)" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="baseNotes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>基调</FormLabel>
                    <FormControl>
                      <Input placeholder="例如：White Musk, Cedarwood (用逗号分隔)" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <h3 className="text-lg font-semibold pt-4 border-t mt-6">其他信息 (可选)</h3>
              <FormField
                control={form.control}
                name="ingredients"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>成分</FormLabel>
                    <FormControl>
                      <Textarea placeholder="例如：Alcohol Denat., Parfum, Aqua (用逗号分隔)" rows={3} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">产品状态</FormLabel>
                      <FormDescription>
                        控制产品是否在网站上可见和可购买。
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading || isFetchingProduct} className="w-full">
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> 正在更新...</> : '更新产品到 Firestore'}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
```