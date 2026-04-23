
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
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
import { addProduct } from '@/lib/mock-data';
import { ArrowLeft, UploadCloud, Loader2, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

const scentOptions = ["Floral", "Woody", "Citrus", "Oriental", "Fresh", "Aquatic", "Spicy", "Amber", "Green", "Aromatic"];

const productSchema = z.object({
  name: z.string().min(2, "名称太短"),
  brand: z.string().min(1, "请输入品牌"),
  description: z.string().min(5, "描述太短"),
  longDescription: z.string().optional(),
  price: z.coerce.number().min(0.01, "价格必须大于0"),
  stock: z.coerce.number().int().min(0, "库存不能为负数"),
  scentProfile: z.array(z.string()).min(1, "至少选择一个香型"),
  topNotes: z.string().optional(),
  heartNotes: z.string().optional(),
  baseNotes: z.string().optional(),
  ingredients: z.string().optional(),
  isActive: z.boolean().default(true),
});

type FormValues = z.infer<typeof productSchema>;

export default function AddProductPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [imageBase64, setImageBase64] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '', brand: '', description: '', price: 0, stock: 10, scentProfile: [], isActive: true,
    }
  });

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImageBase64(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: FormValues) => {
    setIsSaving(true);
    const newProduct = {
      ...data,
      imageUrl: imageBase64 || "https://picsum.photos/seed/default/600/800",
      topNotes: data.topNotes?.split(',').map(s => s.trim()).filter(Boolean),
      heartNotes: data.heartNotes?.split(',').map(s => s.trim()).filter(Boolean),
      baseNotes: data.baseNotes?.split(',').map(s => s.trim()).filter(Boolean),
      ingredients: data.ingredients?.split(',').map(s => s.trim()).filter(Boolean),
      reviews: [],
    };

    const result = await addProduct(newProduct as any);
    if (result) {
      toast({ title: "发布成功", description: `香水 "${result.name}" 已成功添加到数据库。` });
      router.push('/admin/products');
    }
    setIsSaving(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-3xl font-bold">发布新产品</h1>
          <p className="text-muted-foreground">填写以下信息将新香水上架到您的商店。</p>
        </div>
        <Button variant="ghost" asChild><Link href="/admin/products"><ArrowLeft className="mr-2 h-4 w-4" /> 返回列表</Link></Button>
      </header>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Image Section */}
            <div className="md:col-span-1 space-y-4">
              <Label>商品图片</Label>
              <div className="relative aspect-[3/4] rounded-lg border-2 border-dashed flex flex-col items-center justify-center bg-muted/50 overflow-hidden">
                {imageBase64 ? (
                  <img src={imageBase64} className="w-full h-full object-cover" alt="预览" />
                ) : (
                  <div className="text-center p-4">
                    <UploadCloud className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
                    <p className="text-xs text-muted-foreground">点击上传图片</p>
                  </div>
                )}
                <Input type="file" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
              </div>
              <p className="text-[10px] text-muted-foreground italic text-center">建议比例 3:4，支持 JPG/PNG</p>
            </div>

            {/* Basic Info Section */}
            <div className="md:col-span-2 space-y-6">
              <Card>
                <CardHeader><CardTitle>基本信息</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="name" render={({field}) => (
                      <FormItem><FormLabel>香水名称</FormLabel><FormControl><Input placeholder="例如: 晨露之境" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="brand" render={({field}) => (
                      <FormItem><FormLabel>品牌</FormLabel><FormControl><Input placeholder="例如: shibel Signature" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="description" render={({field}) => (
                    <FormItem><FormLabel>短描述 (用于列表展示)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="price" render={({field}) => (
                      <FormItem><FormLabel>销售价格 ($)</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="stock" render={({field}) => (
                      <FormItem><FormLabel>初始库存</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <Card>
            <CardHeader><CardTitle>专业详情</CardTitle><CardDescription>香调和成分（用英文逗号分隔）</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField control={form.control} name="topNotes" render={({field}) => (
                  <FormItem><FormLabel>前调 (Top Notes)</FormLabel><FormControl><Input placeholder="Bergamot, Lemon" {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="heartNotes" render={({field}) => (
                  <FormItem><FormLabel>中调 (Heart Notes)</FormLabel><FormControl><Input placeholder="Rose, Jasmine" {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="baseNotes" render={({field}) => (
                  <FormItem><FormLabel>后调 (Base Notes)</FormLabel><FormControl><Input placeholder="Musk, Amber" {...field} /></FormControl></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="ingredients" render={({field}) => (
                <FormItem><FormLabel>成分列表</FormLabel><FormControl><Textarea placeholder="Alcohol, Water, Parfum..." {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="scentProfile" render={() => (
                <FormItem>
                  <FormLabel>选择香型分类</FormLabel>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {scentOptions.map(opt => (
                      <FormField key={opt} control={form.control} name="scentProfile" render={({field}) => (
                        <div className="flex items-center space-x-2 bg-secondary/50 px-3 py-1.5 rounded-full border">
                          <Checkbox checked={field.value.includes(opt)} onCheckedChange={(checked) => {
                            return checked ? field.onChange([...field.value, opt]) : field.onChange(field.value.filter(v => v !== opt));
                          }} />
                          <label className="text-sm font-medium">{opt}</label>
                        </div>
                      )} />
                    ))}
                  </div>
                </FormItem>
              )} />
            </CardContent>
          </Card>

          <div className="flex justify-between items-center bg-card p-6 rounded-lg border shadow-sm">
            <FormField control={form.control} name="isActive" render={({field}) => (
              <div className="flex items-center gap-4">
                <Switch checked={field.value} onCheckedChange={field.onChange} />
                <div><p className="font-bold">立即发布上架</p><p className="text-xs text-muted-foreground">关闭后商品将存为草稿，前端不可见。</p></div>
              </div>
            )} />
            <Button type="submit" size="lg" disabled={isSaving}>
              {isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> 保存中...</> : "确认发布商品"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
