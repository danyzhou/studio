
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">支付管理</h1>
          <p className="text-lg text-muted-foreground">
            管理和查看交易信息。
          </p>
        </div>
         <Button variant="outline" asChild>
          <Link href="/admin/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" /> 返回仪表盘
          </Link>
        </Button>
      </header>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="mr-2 h-5 w-5 text-accent"/>
            支付管理功能区
          </CardTitle>
          <CardDescription>
            此部分为支付管理功能的占位符。在完整的电子商务系统中，您将能够在此处查看交易、处理退款和管理支付网关设置。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            未来的功能将包括：
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-2">
            <li>查看交易列表（成功、失败、待处理）。</li>
            <li>按日期、客户、金额等搜索和筛选交易。</li>
            <li>查看单个交易的详细信息。</li>
            <li>处理退款请求（模拟或集成实际退款API）。</li>
            <li>与支付网关（如Stripe, PayPal）集成的配置和状态监控。</li>
            <li>生成支付报告和分析。</li>
          </ul>
          <div className="mt-6 p-4 bg-secondary/50 border border-dashed border-border rounded-md">
            <p className="text-sm text-secondary-foreground font-semibold">开发者提示：</p>
            <p className="text-xs text-secondary-foreground">
              真实的支付处理需要与第三方支付服务提供商进行安全后端集成。
              前端仅用于展示和发起操作，所有敏感操作和数据处理都应在后端进行。
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
