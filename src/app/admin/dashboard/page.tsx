
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Package, ShoppingBag, Users, LogOut, Settings, Tag } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold">Admin Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Welcome to the Scent Boutique control panel.
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/admin/login">
            <LogOut className="mr-2 h-4 w-4" /> Logout (Simulated)
          </Link>
        </Button>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Products
            </CardTitle>
            <Package className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">125</div>
            <p className="text-xs text-muted-foreground">
              +5 since last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Orders
            </CardTitle>
            <ShoppingBag className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">842</div>
            <p className="text-xs text-muted-foreground">
              +12% since last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Registered Users</CardTitle>
            <Users className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">350</div>
            <p className="text-xs text-muted-foreground">
              +2 new users today
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sales Analytics</CardTitle>
            <BarChart className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$15,231.89</div>
            <p className="text-xs text-muted-foreground">
              View detailed reports
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="font-headline text-2xl font-semibold">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="outline" asChild>
            <Link href="/admin/products">
              <Package className="mr-2 h-4 w-4" /> Manage Products
            </Link>
          </Button>
          <Button variant="outline" disabled> {/* Placeholder */}
            <ShoppingBag className="mr-2 h-4 w-4" /> View Orders
          </Button>
          <Button variant="outline" disabled> {/* Placeholder */}
            <Users className="mr-2 h-4 w-4" /> User Management
          </Button>
          <Button variant="outline" asChild>
            <Link href="/admin/categories">
             <Tag className="mr-2 h-4 w-4" /> Manage Categories
            </Link>
          </Button>
          <Button variant="outline" disabled> {/* Placeholder */}
            <Settings className="mr-2 h-4 w-4" /> Site Settings
          </Button>
        </div>
      </div>
       <p className="text-sm text-muted-foreground pt-8">
          This is a placeholder dashboard. Full functionality for product management, order tracking, and user administration will be implemented progressively. Access to this dashboard should be protected by a robust authentication system in a real application.
        </p>
    </div>
  );
}
