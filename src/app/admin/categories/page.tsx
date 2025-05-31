
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tag, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">分类管理</h1>
          <p className="text-lg text-muted-foreground">
            按分类组织您的产品。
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
            <Tag className="mr-2 h-5 w-5 text-accent"/>
            分类管理
          </CardTitle>
          <CardDescription>
            此部分是分类管理功能的占位符。在一个完整的应用程序中，您将能够在此处添加、编辑和删除产品分类。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            未来的功能将包括：
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-2">
            <li>查看现有分类。</li>
            <li>添加具有名称和关联香型的新分类。</li>
            <li>编辑现有分类的详细信息。</li>
            <li>删除分类（并考虑使用这些分类的产品）。</li>
          </ul>
          <div className="mt-6 p-4 bg-secondary/50 border border-dashed border-border rounded-md">
            <p className="text-sm text-secondary-foreground font-semibold">开发者提示：</p>
            <p className="text-xs text-secondary-foreground">
              目前，分类在 <code className="bg-muted px-1 py-0.5 rounded text-xs">src/lib/mock-data.ts</code> 中定义。
              动态的分类管理系统将需要后端集成来存储和管理分类数据。
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
