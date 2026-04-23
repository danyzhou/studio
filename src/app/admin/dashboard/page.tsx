
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Package, ShoppingBag, Users, LogOut, Settings, Tag, CreditCard, Database, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { seedDatabase } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function AdminDashboardPage() {
  const [isSeeding, setIsSeeding] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleSeedData = async () => {
    setIsSeeding(true);
    try {
      const success = await seedDatabase();
      if (success) {
        toast({
          title: "初始化成功",
          description: "演示产品已成功添加到数据库。",
        });
        router.refresh();
      } else {
        toast({
          title: "无需操作",
          description: "数据库中已存在数据。",
          variant: "default",
        });
      }
    } catch (error) {
      toast({
        title: "初始化失败",
        description: "连接数据库时发生错误。",
        variant: "destructive",
      });
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">管理后台</h1>
          <p className="text-lg text-muted-foreground">
            欢迎回到 shibel 控制面板。
          </p>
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

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">总产品数</CardTitle>
            <Package className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">125</div>
            <p className="text-xs text-muted-foreground">比上月增加5个</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">总订单数</CardTitle>
            <ShoppingBag className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">842</div>
            <p className="text-xs text-muted-foreground">比上月增加12%</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">注册用户数</CardTitle>
            <Users className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">350</div>
            <p className="text-xs text-muted-foreground">今日新增2名用户</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">销售分析</CardTitle>
            <BarChart className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$15,231.89</div>
            <p className="text-xs text-muted-foreground">查看详细报告</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="font-headline text-2xl font-semibold">快捷操作</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="outline" asChild>
            <Link href="/admin/products">
              <Package className="mr-2 h-4 w-4" /> 管理产品
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/admin/categories">
             <Tag className="mr-2 h-4 w-4" /> 管理分类
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/admin/payments">
             <CreditCard className="mr-2 h-4 w-4" /> 支付管理
            </Link>
          </Button>
          <Button variant="outline" disabled>
            <Settings className="mr-2 h-4 w-4" /> 网站设置
          </Button>
        </div>
      </div>
      
      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            系统说明
          </CardTitle>
          <CardDescription>
            当前系统已连接至 Firestore 数据库。
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-2">
          <p>• 点击“初始化数据”可以将预设的香水产品（Ephemeral Bloom, Desert Whisper 等）一键导入您的数据库。</p>
          <p>• 产品图片已使用 <b>shibel</b> 品牌专属的随机生成器。</p>
          <p>• 所有在后台进行的“产品添加”和“信息修改”都将永久保存在您的 Firebase 项目中。</p>
        </CardContent>
      </Card>
    </div>
  );
}
