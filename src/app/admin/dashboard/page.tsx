
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Package, ShoppingBag, Users, LogOut, Settings, Tag, CreditCard, Database, Loader2, Palette, Check, Globe, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { seedDatabase } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useTheme } from "@/components/layout/theme-provider";
import { cn } from "@/lib/utils";

const themes = [
  { id: 'default', name: '经典青 (Teal)', color: 'bg-[#2a6b6b]' },
  { id: 'theme-rose', name: '浪漫玫 (Rose)', color: 'bg-[#cc3366]' },
  { id: 'theme-amber', name: '活力橙 (Amber)', color: 'bg-[#cc7a00]' },
  { id: 'theme-blue', name: '深邃蓝 (Blue)', color: 'bg-[#2563eb]' },
  { id: 'theme-violet', name: '尊贵紫 (Violet)', color: 'bg-[#7c3aed]' },
];

export default function AdminDashboardPage() {
  const [isSeeding, setIsSeeding] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const handleSeedData = async () => {
    setIsSeeding(true);
    try {
      const success = await seedDatabase();
      if (success) {
        toast({ title: "初始化成功", description: "演示产品已成功添加到数据库。" });
        router.refresh();
      } else {
        toast({ title: "无需操作", description: "数据库中已存在数据。" });
      }
    } catch (error) {
      toast({ title: "初始化失败", description: "连接数据库时发生错误。", variant: "destructive" });
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">管理后台</h1>
          <p className="text-lg text-muted-foreground">欢迎回到 shibel 控制面板，在这里管理您的整个商店。</p>
        </div>
        <div className="flex gap-4">
           <Button variant="secondary" onClick={handleSeedData} disabled={isSeeding}>
            {isSeeding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Database className="mr-2 h-4 w-4" />}
            初始化数据
          </Button>
          <Button variant="outline" asChild>
            <Link href="/admin888">
              <LogOut className="mr-2 h-4 w-4" /> 登出
            </Link>
          </Button>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Quick Links */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              商品管理
            </CardTitle>
            <CardDescription>添加新香水、调整价格和库存。</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" asChild>
              <Link href="/admin/products">进入管理</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              网站内容设置
            </CardTitle>
            <CardDescription>编辑首页文字、联系电话和地址。</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="default" className="w-full" asChild>
              <Link href="/admin/settings">进入设置 (CMS)</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" />
              品牌主题
            </CardTitle>
            <CardDescription>一键更换全站配色风格。</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 justify-center">
              {themes.slice(0, 3).map(t => (
                <button 
                  key={t.id} 
                  onClick={() => setTheme(t.id as any)} 
                  className={cn("w-8 h-8 rounded-full border-2", t.color, theme === t.id ? "ring-2 ring-offset-2 ring-primary" : "")} 
                  title={t.name}
                />
              ))}
              <span className="text-xs text-muted-foreground self-center ml-2">更多颜色见下方...</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-accent" />
            所有可用主题颜色
          </CardTitle>
          <CardDescription>点击下方颜色即刻改变全站视觉风格。</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id as any)}
                className={cn(
                  "relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all hover:scale-105",
                  theme === t.id ? "border-primary bg-primary/5 shadow-inner" : "border-transparent bg-muted/30"
                )}
              >
                <div className={cn("w-12 h-12 rounded-full shadow-inner", t.color)} />
                <span className="text-sm font-medium">{t.name}</span>
                {theme === t.id && (
                  <div className="absolute top-2 right-2 bg-primary text-white p-0.5 rounded-full">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">活跃产品</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">已在前端展示</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">总订单数</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">842</div>
            <p className="text-xs text-muted-foreground">来自模拟数据</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">注册用户</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">350</div>
            <p className="text-xs text-muted-foreground">今日新增 2 名</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">预估月销售</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$15,231.89</div>
            <p className="text-xs text-green-600">↑ 12% 增长</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
