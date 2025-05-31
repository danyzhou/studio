
'use client';

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@/types";
import { ShoppingBag } from "lucide-react";

interface AddToCartButtonProps {
  product: Pick<Product, 'id' | 'name' | 'stock' | 'isActive'>;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { toast } = useToast();

  const handleAddToCart = () => {
    // In a real application, you would add the product to a cart state (e.g., Context, Zustand, Redux)
    // and potentially make an API call.
    console.log(`Product ${product.name} (ID: ${product.id}) added to cart (simulated).`);
    toast({
      title: "已添加到购物车 (模拟)",
      description: `${product.name} 已添加到您的购物车。`,
    });
  };

  const isDisabled = product.stock === 0 || !product.isActive;
  let buttonText = 'Add to Cart';
  if (product.stock === 0) {
    buttonText = '缺货';
  } else if (!product.isActive) {
    buttonText = '暂不可用';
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
