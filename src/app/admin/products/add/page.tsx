
'use client';

import { useForm, type SubmitHandler, Controller } from 'react-hook-form';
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
import { useToast } from '@/hooks/use-toast';
import { getUniqueScentProfiles } from '@/lib/mock-data';
import { ArrowLeft, UploadCloud, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import type { Product } from '@/types';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const productSchema = z.object({
  name: z.string().min(3, { message: '产品名称至少需要3个字符。' }),
  brand: z.string().min(2, { message: '品牌名称至少需要2个字符。' }),
  description: z.string().min(10, { message: '简短描述至少需要10个字符。' }),
  longDescription: z.string().optional(),
  price: z.coerce.number().min(0.01, { message: '价格必须大于0。' }),
  stock: z.coerce.number().int().min(0, { message: '库存不能为负数。' }),
  scentProfile: z.array(z.string()).min(1, { message: '至少选择一个香型。' }),
  topNotes: z.string().optional(), // comma separated
  heartNotes: z.string().optional(), // comma separated
  baseNotes: z.string().optional(), // comma separated
  ingredients: z.string().optional(), // comma separated
  imageUrl: z.string().optional(), // For file input, this won't be directly part of Zod validation in this simple setup
  imageHint: z.string().optional(),
});

type ProductFormValues = z.infer<typeof productSchema>;

const uniqueScentProfiles = getUniqueScentProfiles();

export default function AddProductPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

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
    },
  });

  const onSubmit: SubmitHandler<ProductFormValues> = async (data) => {
    setIsLoading(true);
    console.log('新产品数据 (模拟保存):', data);
    
    // 模拟 API 调用延迟
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: '产品已添加 (模拟)',
      description: `产品 "${data.name}" 已成功添加到系统中（此操作为模拟，数据未持久化）。`,
    });
    setIsLoading(false);
    router.push('/admin/products');
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFileName(event.target.files[0].name);
    } else {
      setFileName(null);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">添加新产品</h1>
          <p className="text-lg text-muted-foreground">填写以下表单以创建新产品。</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/admin/products">
            <ArrowLeft className="mr-2 h-4 w-4" /> 返回产品列表
          </Link>
        </Button>
      </header>

      <Alert variant="default" className="bg-accent/10 border-accent/50 text-accent-foreground">
        <AlertCircle className="h-4 w-4 !text-accent" />
        <AlertTitle className="text-accent">模拟操作提示</AlertTitle>
        <AlertDescription>
          提交此表单将模拟产品创建过程。数据不会被永久保存。图片上传功能仅为UI占位符。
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
                <FormLabel>产品图片 (模拟上传)</FormLabel>
                <FormControl>
                  <div className="flex items-center justify-center w-full">
                    <Label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                            <p className="mb-1 text-sm text-muted-foreground">
                                <span className="font-semibold">点击上传</span> 或拖拽文件到此处
                            </p>
                            <p className="text-xs text-muted-foreground">PNG, JPG, GIF (最大 800x400px)</p>
                            {fileName && <p className="text-xs text-accent mt-1">{fileName}</p>}
                        </div>
                        <Input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/gif" />
                    </Label>
                  </div>
                </FormControl>
                <FormDescription>选择一张产品图片。此为模拟上传，文件不会被实际保存。</FormDescription>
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
                      {uniqueScentProfiles.map((profile) => (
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
                      ))}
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
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? '正在添加...' : '添加产品 (模拟)'}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}
