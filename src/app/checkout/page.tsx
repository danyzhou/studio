'use client';

import { useState } from 'react';
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle2, CreditCard, Truck, ShieldCheck, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsOrdered(true);
      clearCart();
    }, 2000);
  };

  if (isOrdered) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-6 text-center">
        <div className="p-8 bg-primary/10 rounded-full animate-bounce">
          <CheckCircle2 className="w-20 h-16 text-primary" />
        </div>
        <h1 className="font-headline text-5xl font-bold">¡Gracias!</h1>
        <p className="text-xl text-muted-foreground max-w-md">
          Tu pedido ha sido procesado con éxito. Se ha enviado un correo de confirmación a tu bandeja de entrada.
        </p>
        <div className="pt-6 flex gap-4">
          <Button asChild variant="outline">
            <Link href="/">Volver al Inicio</Link>
          </Button>
          <Button asChild className="bg-accent">
            <Link href="/products">Seguir Comprando</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <div className="space-y-8">
      <h1 className="font-headline text-5xl font-bold">Finalizar Compra</h1>
      
      <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-3 gap-10 items-start">
        <div className="lg:col-span-2 space-y-8">
          {/* Shipping Information */}
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-accent" /> Información de Envío
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Nombre</Label>
                  <Input id="firstName" placeholder="Juana" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Apellido</Label>
                  <Input id="lastName" placeholder="Pérez" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <Input id="address" placeholder="Calle del Aroma 123" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">Ciudad</Label>
                  <Input id="city" placeholder="Madrid" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zip">Código Postal</Label>
                  <Input id="zip" placeholder="28001" required />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-accent" /> Método de Pago
              </CardTitle>
              <CardDescription>Todas las transacciones son seguras y encriptadas.</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup defaultValue="credit-card" className="space-y-4">
                <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50">
                  <RadioGroupItem value="credit-card" id="cc" />
                  <Label htmlFor="cc" className="flex-grow cursor-pointer flex justify-between items-center">
                    <span>Tarjeta de Crédito / Débito</span>
                    <div className="flex gap-1 opacity-60">
                      <div className="w-8 h-5 bg-blue-800 rounded text-[8px] text-white flex items-center justify-center font-bold">VISA</div>
                      <div className="w-8 h-5 bg-orange-600 rounded text-[8px] text-white flex items-center justify-center font-bold">MC</div>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-secondary/50">
                  <RadioGroupItem value="paypal" id="paypal" />
                  <Label htmlFor="paypal" className="flex-grow cursor-pointer">PayPal</Label>
                </div>
              </RadioGroup>

              <div className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cn">Número de Tarjeta</Label>
                  <Input id="cn" placeholder="•••• •••• •••• ••••" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="exp">Fecha de Vencimiento</Label>
                    <Input id="exp" placeholder="MM/AA" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input id="cvv" placeholder="•••" required />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Summary Card */}
        <div className="space-y-6">
          <Card className="shadow-xl bg-primary text-primary-foreground border-none">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Total Final</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between opacity-80">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between opacity-80">
                <span>Envío</span>
                <span>Gratis</span>
              </div>
              <Separator className="bg-white/20" />
              <div className="flex justify-between text-2xl font-bold">
                <span>Total</span>
                <span className="text-accent">${totalPrice.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90" size="lg">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Procesando...
                  </>
                ) : (
                  'Completar Compra'
                )}
              </Button>
            </CardFooter>
          </Card>
          
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Compra segura impulsada por shibel.
          </div>
        </div>
      </form>
    </div>
  );
}
