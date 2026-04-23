
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Package, ShoppingBag, Users, LogOut, Settings, Tag, CreditCard, Database, Loader2, Palette, Check, Globe, LayoutGrid, ArrowUpRight, TrendingUp } from "lucide-react";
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
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline text-4xl font-bold">管理后台</h1>
          <p className="text-lg text-muted-foreground flex items-center gap-2">
            欢迎回到 <span className="text-primary font-bold">shibel</span> 控制面板
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
           <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/5" onClick={handleSeedData} disabled={isSeeding}>
            {isSeeding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Database className="mr-2 h-4 w-4" />}
            重置演示数据
          </Button>
          <Button variant="destructive" asChild>
            <Link href="/admin888">
              <LogOut className="mr-2 h-4 w-4" /> 登出
            </Link>
          </Button>
        </div>
      </header>

      {/* Stats Overview - Responsive Grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-none shadow-sm bg-primary/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">总销售额 (模拟)</CardTitle>
            <CreditCard className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$128,432.00</div>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-1 font-bold">
              <TrendingUp className="h-3 w-3" /> +12.5% 较上月
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-accent/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">活跃订单</CardTitle>
            <ShoppingBag className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground mt-1">今天新增 5 个</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-secondary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">在架商品</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground mt-1">包含所有香型</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">店铺访客</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,204</div>
            <p className="text-xs text-green-600 mt-1">↑ 8% 转化率提升</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Quick Links */}
        <Card className="hover:shadow-md transition-all border-l-4 border-l-primary group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              商品库存管理
            </CardTitle>
            <CardDescription>发布新香水、调整价格、上下架状态。</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full rounded-xl h-11" asChild>
              <Link href="/admin/products">
                进入产品库 <ArrowUpRight className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-all border-l-4 border-l-accent group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-accent" />
              网站文字内容 (CMS)
            </CardTitle>
            <CardDescription>编辑首页大标题、联系方式、在线客服信息。</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary" className="w-full rounded-xl h-11 bg-accent/10 text-accent hover:bg-accent/20" asChild>
              <Link href="/admin/settings">
                修改全站文字 <ArrowUpRight className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-all border-l-4 border-l-muted group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-muted-foreground" />
              品牌视觉主题
            </CardTitle>
            <CardDescription>无需重写代码，一键切换全站色彩风格。</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 justify-center mb-4 flex-wrap">
              {themes.map(t => (
                <button 
                  key={t.id} 
                  onClick={() => setTheme(t.id as any)} 
                  className={cn(
                    "w-8 h-8 rounded-full border-2 transition-transform hover:scale-125", 
                    t.color, 
                    theme === t.id ? "ring-2 ring-offset-2 ring-primary" : "border-border"
                  )} 
                  title={t.name}
                />
              ))}
            </div>
            <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest font-bold">点击预览颜色</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-lg bg-gradient-to-br from-card to-muted/20 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
           <Palette className="w-40 h-40" />
        </div>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            品牌色彩实验室
          </CardTitle>
          <CardDescription>为您的店铺选择一套最符合当下促销氛围的色彩组合。</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id as any)}
                className={cn(
                  "relative flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all group",
                  theme === t.id ? "border-primary bg-primary/5 shadow-inner scale-105" : "border-transparent bg-background hover:bg-muted/50"
                )}
              >
                <div className={cn("w-12 h-12 rounded-full shadow-lg transition-transform group-hover:scale-110", t.color)} />
                <span className="text-xs font-bold">{t.name}</span>
                {theme === t.id && (
                  <div className="absolute top-2 right-2 bg-primary text-white p-1 rounded-full">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
