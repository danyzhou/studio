'use client';

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@/types";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/cart-context";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { toast } = useToast();
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
    toast({
      title: "Añadido al carrito",
      description: `${product.name} se ha añadido a tu carrito.`,
    });
  };

  const isDisabled = product.stock === 0 || !product.isActive;
  let buttonText = 'Añadir al Carrito';
  if (product.stock === 0) {
    buttonText = 'Agotado';
  } else if (!product.isActive) {
    buttonText = 'No disponible';
  }

  return (
    <Button
      size="lg"
      className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
      onClick={handleAddToCart}
      disabled={isDisabled}
    >
      <ShoppingBag className="mr-2 h-5 w-5" />
      {buttonText}
    </Button>
  );
}
