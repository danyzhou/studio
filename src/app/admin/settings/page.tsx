
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { getSiteSettings, updateSiteSettings } from '@/lib/mock-data';
import { ArrowLeft, Loader2, Save, Globe, MessageCircle } from 'lucide-react';
import Link from 'next/link';

const settingsSchema = z.object({
  heroTitle: z.string().min(1, "请输入首页标题"),
  heroSubtitle: z.string().min(1, "请输入首页描述"),
  contactEmail: z.string().email("请输入有效的电子邮箱"),
  contactPhone: z.string().min(1, "请输入联系电话"),
  shopAddress: z.string().min(1, "请输入店铺地址"),
  currency: z.string().default("USD"),
  whatsappNumber: z.string().optional(),
  whatsappMessage: z.string().optional(),
});

type SettingsValues = z.infer<typeof settingsSchema>;

export default function AdminSettingsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const form = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      heroTitle: 'shibel',
      heroSubtitle: '',
      contactEmail: '',
      contactPhone: '',
      shopAddress: '',
      currency: 'USD',
      whatsappNumber: '',
      whatsappMessage: '',
    }
  });

  useEffect(() => {
    async function loadSettings() {
      const data = await getSiteSettings();
      form.reset(data);
      setIsLoading(false);
    }
    loadSettings();
  }, [form]);

  const onSubmit = async (data: SettingsValues) => {
    setIsSaving(true);
    const success = await updateSiteSettings(data);
    if (success) {
      toast({ title: "保存成功", description: "网站内容已更新，前端将立即生效。" });
    } else {
      toast({ title: "保存失败", description: "无法连接到云端数据库。", variant: "destructive" });
    }
    setIsSaving(false);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground">正在加载网站设置...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-3xl font-bold">网站内容设置 (CMS)</h1>
          <p className="text-lg text-muted-foreground">无需代码，直接修改全站显示的文字和信息。</p>
        </div>
        <Button variant="ghost" asChild>
          <Link href="/admin/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" /> 返回
          </Link>
        </Button>
      </header>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                首页英雄区内容
              </CardTitle>
              <CardDescription>控制首页顶部大图上显示的欢迎语。</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField control={form.control} name="heroTitle" render={({field}) => (
                <FormItem>
                  <FormLabel>首页大标题</FormLabel>
                  <FormControl><Input placeholder="例如: shibel" {...field} /></FormControl>
                  <FormDescription>轮播图第一页的主标题。</FormDescription>
                </FormItem>
              )} />
              <FormField control={form.control} name="heroSubtitle" render={({field}) => (
                <FormItem>
                  <FormLabel>副标题 / 描述</FormLabel>
                  <FormControl><Textarea rows={3} placeholder="例如: 探索您的专属香气..." {...field} /></FormControl>
                  <FormDescription>出现在标题下方的详细说明文字。</FormDescription>
                </FormItem>
              )} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-green-500" />
                WhatsApp 客服设置
              </CardTitle>
              <CardDescription>配置悬浮在页面右下角的在线客服图标。</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField control={form.control} name="whatsappNumber" render={({field}) => (
                <FormItem>
                  <FormLabel>WhatsApp 电话号码</FormLabel>
                  <FormControl><Input placeholder="例如: 34123456789 (含国家代码)" {...field} /></FormControl>
                  <FormDescription>不要包含 "+" 或空格，仅填入纯数字。</FormDescription>
                </FormItem>
              )} />
              <FormField control={form.control} name="whatsappMessage" render={({field}) => (
                <FormItem>
                  <FormLabel>自动欢迎语</FormLabel>
                  <FormControl><Input placeholder="例如: Hola! Quisiera más información..." {...field} /></FormControl>
                  <FormDescription>顾客点击图标后，聊天框内会自动填写的首句文字。</FormDescription>
                </FormItem>
              )} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>常规联系信息</CardTitle>
              <CardDescription>设置出现在全站页脚和联系页面的静态内容。</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="contactEmail" render={({field}) => (
                  <FormItem><FormLabel>客服邮箱</FormLabel><FormControl><Input type="email" {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="contactPhone" render={({field}) => (
                  <FormItem><FormLabel>联系电话</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="shopAddress" render={({field}) => (
                <FormItem><FormLabel>门店地址</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
              )} />
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" size="lg" disabled={isSaving}>
              {isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> 保存中...</> : <><Save className="mr-2 h-4 w-4" /> 确认保存并应用</>}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
