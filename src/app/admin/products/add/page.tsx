
'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { getUniqueScentProfiles as getMockUniqueScentProfiles, addProduct as apiAddProduct } from '@/lib/mock-data'; // getUniqueScentProfiles will be updated
import { ArrowLeft, UploadCloud, AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import type { NewProductData } from '@/types';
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

// Helper to convert comma-separated string to string array
const stringToArray = (str: string | undefined): string[] | undefined => {
  if (!str || str.trim() === '') return undefined;
  return str.split(',').map(s => s.trim()).filter(s => s.length > 0);
};

export default function AddProductPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [uniqueScentProfiles, setUniqueScentProfiles] = useState<string[]>([]);

  // Fetch scent profiles on mount - in a real app these might come from DB too
  useState(async () => {
    const profiles = await getMockUniqueScentProfiles(); // Still uses mock for now, can be adapted
    setUniqueScentProfiles(profiles);
  });


  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      brand: '',
      description: '',
      longDescription: '',
      price: 0,
      stock: 0,
      scentProfile: [],
      topNotes: '',
      heartNotes: '',
      baseNotes: '',
      ingredients: '',
      imageHint: '',
      isActive: true,
    },
  });

  const onSubmit: SubmitHandler<ProductFormValues> = async (data) => {
    setIsLoading(true);
    
    const productToSave: NewProductData = {
      ...data,
      topNotes: stringToArray(data.topNotes),
      heartNotes: stringToArray(data.heartNotes),
      baseNotes: stringToArray(data.baseNotes),
      ingredients: stringToArray(data.ingredients),
      // For real persistence, imageUrl should come from an upload service.
      // For now, use placeholder or base64 if "uploaded".
      imageUrl: imageBase64 || `https://placehold.co/600x800.png?text=${encodeURIComponent(data.name)}`,
      imageHint: data.imageHint,
      reviews: [], // New products start with no reviews
    };

    try {
      const newProduct = await apiAddProduct(productToSave);
      if (newProduct) {
        toast({
          title: '产品已添加',
          description: `产品 "${newProduct.name}" 已成功添加到 Firestore 数据库。`,
        });
        router.push('/admin/products');
      } else {
        throw new Error('Failed to add product to Firestore');
      }
    } catch (error) {
       toast({
        title: '添加失败',
        description: `添加产品时出错: ${error instanceof Error ? error.message : '未知错误'}`,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Basic validation for file type and size (example)
      if (!['image/png', 'image/jpeg', 'image/gif'].includes(file.type)) {
        toast({ title: '无效文件类型', description: '请上传 PNG, JPG, 或 GIF 图片。', variant: 'destructive' });
        return;
      }
      if (file.size > 2 * 1024 * 1024) { // 2MB limit example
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
      setFileName(null);
      setImageBase64(null);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">添加新产品</h1>
          <p className="text-lg text-muted-foreground">填写以下表单以创建新产品并保存到 Firestore。</p>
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
          提交此表单会将产品数据保存到您的 Firebase Firestore 数据库。图片上传功能仅为UI占位符（使用Base64预览），实际图片存储需要额外设置。
        </AlertDescription>
      </Alert>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card>
            <CardHeader>
              <CardTitle>产品信息</CardTitle>
              <CardDescription>请提供产品的详细信息。</CardDescription>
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
                        <Input placeholder="例如：Ephemeral Bloom" {...field} />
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
                        <Input placeholder="例如：Aura Fragrances" {...field} />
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
                      <Textarea placeholder="对产品的简短介绍..." rows={3} {...field} />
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
                      <Textarea placeholder="对产品的详细描述..." rows={5} {...field} />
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
                        <Input type="number" step="0.01" placeholder="例如：75.99" {...field} />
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
                        <Input type="number" placeholder="例如：15" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormItem>
                <FormLabel>产品图片 (占位符)</FormLabel>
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
                                <span className="font-semibold">点击上传</span> 或拖拽文件到此处
                            </p>
                            <p className="text-xs text-muted-foreground">PNG, JPG, GIF (最大 2MB)</p>
                            {fileName && <p className="text-xs text-accent mt-1">{fileName}</p>}
                        </div>
                        <Input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/gif" />
                    </Label>
                  </div>
                </FormControl>
                <FormDescription>选择一张产品图片。图片将以Base64格式预览，理想情况下应上传到云存储 (如 Firebase Storage) 并保存URL。</FormDescription>
                <FormMessage />
              </FormItem>
               <FormField
                control={form.control}
                name="imageHint"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>图片AI提示 (可选, 1-2个词)</FormLabel>
                    <FormControl>
                      <Input placeholder="例如: perfume bottle" {...field} />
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
                                      return checked
                                        ? field.onChange([...(field.value || []), profile])
                                        : field.onChange(
                                            (field.value || []).filter(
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
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> 正在添加...</> : '添加产品到 Firestore'}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
