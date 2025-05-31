
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Package, ShoppingBag, Users, LogOut, Settings, Tag, CreditCard } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">管理后台</h1>
          <p className="text-lg text-muted-foreground">
            欢迎来到 Scent Boutique 控制面板。
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/admin888"> {/* Updated logout link */}
            <LogOut className="mr-2 h-4 w-4" /> 登出 (模拟)
          </Link>
        </Button>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              总产品数
            </CardTitle>
            <Package className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">125</div>
            <p className="text-xs text-muted-foreground">
              比上月增加5个
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              总订单数
            </CardTitle>
            <ShoppingBag className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">842</div>
            <p className="text-xs text-muted-foreground">
              比上月增加12%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">注册用户数</CardTitle>
            <Users className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">350</div>
            <p className="text-xs text-muted-foreground">
              今日新增2名用户
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">销售分析</CardTitle>
            <BarChart className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$15,231.89</div>
            <p className="text-xs text-muted-foreground">
              查看详细报告
            </p>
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
          <Button variant="outline" disabled> {/* Placeholder */}
            <ShoppingBag className="mr-2 h-4 w-4" /> 查看订单
          </Button>
          <Button variant="outline" disabled> {/* Placeholder */}
            <Users className="mr-2 h-4 w-4" /> 用户管理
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
          <Button variant="outline" disabled> {/* Placeholder */}
            <Settings className="mr-2 h-4 w-4" /> 网站设置
          </Button>
        </div>
      </div>
       <p className="text-sm text-muted-foreground pt-8">
          这是一个占位仪表盘。产品管理、订单跟踪和用户管理的全部功能将逐步实现。在实际应用中，应通过强大的身份验证系统保护对此仪表盘的访问。
        </p>
    </div>
  );
}
