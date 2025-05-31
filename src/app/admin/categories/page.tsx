
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tag, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">Manage Categories</h1>
          <p className="text-lg text-muted-foreground">
            Organize your products by categories.
          </p>
        </div>
         <Button variant="outline" asChild>
          <Link href="/admin/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
          </Link>
        </Button>
      </header>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Tag className="mr-2 h-5 w-5 text-accent"/>
            Category Management
          </CardTitle>
          <CardDescription>
            This section is a placeholder for category management features. 
            In a complete application, you would be able to add, edit, and delete product categories here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Future functionalities would include:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-2">
            <li>Viewing existing categories.</li>
            <li>Adding new categories with names and associated scent profiles.</li>
            <li>Editing existing category details.</li>
            <li>Deleting categories (with considerations for products using them).</li>
          </ul>
          <div className="mt-6 p-4 bg-secondary/50 border border-dashed border-border rounded-md">
            <p className="text-sm text-secondary-foreground font-semibold">Developer Note:</p>
            <p className="text-xs text-secondary-foreground">
              Currently, categories are defined in <code className="bg-muted px-1 py-0.5 rounded text-xs">src/lib/mock-data.ts</code>. 
              A dynamic category management system would require backend integration to store and manage category data.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
