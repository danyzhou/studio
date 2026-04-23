'use client';

import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <div className="p-8 bg-secondary/30 rounded-full">
          <ShoppingBag className="w-16 h-16 text-muted-foreground" />
        </div>
        <h1 className="font-headline text-3xl font-bold text-center">Tu carrito está vacío</h1>
        <p className="text-muted-foreground text-center max-w-md">
          Parece que aún no has añadido ninguna fragancia a tu colección.
        </p>
        <Button asChild size="lg" className="bg-accent text-accent-foreground">
          <Link href="/products">Explorar Colección</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="font-headline text-5xl font-bold">Carrito de Compras</h1>
      
      <div className="grid lg:grid-cols-3 gap-10 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <Card key={item.id} className="overflow-hidden border-none shadow-md">
              <div className="flex flex-col sm:flex-row p-4 gap-6">
                <div className="relative w-full sm:w-32 aspect-[3/4] rounded-lg overflow-hidden shrink-0">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-grow space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{item.brand}</p>
                      <h3 className="font-headline text-xl font-bold hover:text-accent transition-colors">
                        <Link href={`/products/${item.id}`}>{item.name}</Link>
                      </h3>
                    </div>
                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => removeFromCart(item.id)}>
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.scentProfile.slice(0, 2).map(p => (
                      <span key={p} className="text-[10px] bg-secondary px-2 py-0.5 rounded-full">{p}</span>
                    ))}
                  </div>
                  <div className="flex justify-between items-end mt-4">
                    <div className="flex items-center border rounded-md">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-none" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-lg font-semibold text-accent">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <Card className="shadow-xl bg-card border-none">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Resumen del Pedido</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Productos ({totalItems})</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Envío</span>
              <span className="text-primary font-medium">Gratis</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Impuestos Estimados</span>
              <span>$0.00</span>
            </div>
            <Separator />
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-accent">${totalPrice.toFixed(2)}</span>
            </div>
            <Button asChild className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 mt-6" size="lg">
              <Link href="/checkout">
                Continuar al Pago <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <p className="text-[10px] text-center text-muted-foreground mt-4 italic">
              Todos los precios incluyen IVA cuando corresponde.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
