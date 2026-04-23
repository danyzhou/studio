import { getProductById, getAllProducts } from '@/lib/mock-data'; 
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import StarRating from '@/components/products/star-rating';
import ReviewCard from '@/components/products/review-card';
import { ChevronLeft, AlertCircle, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from '@/components/ui/button'; 
import AddToCartButton from '@/components/products/add-to-cart-button'; 
import ProductCard from '@/components/products/product-card';

interface ProductDetailPageProps {
  params: { id: string };
}

export async function generateStaticParams() {
  const products = await getAllProducts(); 
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = await getProductById(params.id);

  if (!product) {
    return (
      <div className="container mx-auto py-10 px-4 text-center">
        <Alert variant="destructive" className="max-w-md mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Producto no encontrado</AlertTitle>
            <AlertDescription>
                Lo sentimos, no pudimos encontrar el producto solicitado.
                <Button variant="link" asChild className="mt-2">
                    <Link href="/products">Volver a Productos</Link>
                </Button>
            </AlertDescription>
        </Alert>
      </div>
    );
  }

  const allProducts = await getAllProducts();
  const relatedProducts = allProducts
    .filter(p => p.id !== product.id && p.isActive && (
      p.brand === product.brand || 
      p.scentProfile.some(profile => product.scentProfile.includes(profile))
    ))
    .slice(0, 3);

  const averageRating = product.reviews && product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

  return (
    <div className="space-y-12 pb-20">
      <Button variant="outline" asChild className="mb-6">
        <Link href="/products">
          <ChevronLeft className="mr-2 h-4 w-4" /> Volver a Productos
        </Link>
      </Button>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
        {/* Product Image */}
        <div className="space-y-4">
          <Card className="overflow-hidden shadow-2xl border-none">
            <div className="aspect-[4/5] relative w-full">
              <Image
                src={product.imageUrl || 'https://placehold.co/600x800.png?text=Image+Not+Available'}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform hover:scale-105 duration-700"
                priority
                data-ai-hint={product.imageHint || "perfume bottle"}
              />
            </div>
          </Card>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 p-3 bg-secondary/30 rounded-lg text-xs font-medium">
              <Truck className="h-4 w-4 text-primary" /> Entrega Estándar Gratuita
            </div>
            <div className="flex items-center gap-2 p-3 bg-secondary/30 rounded-lg text-xs font-medium">
              <ShieldCheck className="h-4 w-4 text-primary" /> Garantía 100% Auténtico
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <header>
            <p className="text-sm uppercase tracking-widest text-accent font-bold mb-2">{product.brand}</p>
            <h1 className="font-headline text-6xl font-bold mb-4 leading-tight">{product.name}</h1>
            {product.reviews && product.reviews.length > 0 && (
              <div className="flex items-center gap-3 mb-4">
                <StarRating rating={averageRating} />
                <span className="text-sm text-muted-foreground font-medium">({product.reviews.length} reseñas)</span>
              </div>
            )}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.scentProfile?.map(profile => (
                <Badge key={profile} variant="secondary" className="px-3 py-1">{profile}</Badge>
              ))}
            </div>
            <p className="text-4xl font-bold text-accent">${product.price.toFixed(2)}</p>
          </header>

          <div className="prose prose-neutral">
             <p className="text-lg leading-relaxed text-muted-foreground">{product.longDescription || product.description}</p>
          </div>

          <div className="space-y-4">
            <AddToCartButton product={product} />
            
            {!product.isActive && (
              <p className="text-sm text-destructive text-center font-medium bg-destructive/10 p-2 rounded">Este producto no está disponible actualmente.</p>
            )}
            {product.isActive && product.stock < 10 && product.stock > 0 && (
               <p className="text-sm text-destructive text-center font-bold">¡Stock bajo: Solo quedan {product.stock} unidades!</p>
            )}
             {product.isActive && product.stock === 0 && (
               <p className="text-sm text-destructive text-center font-bold bg-destructive/10 p-2 rounded">Agotado</p>
            )}
          </div>

          <Separator />
          
          {/* Notes Preview */}
          <div className="grid grid-cols-3 gap-4 text-center">
            {product.topNotes?.[0] && (
              <div>
                <p className="text-[10px] uppercase text-muted-foreground font-bold">Nota de salida</p>
                <p className="text-sm font-medium">{product.topNotes[0]}</p>
              </div>
            )}
            {product.heartNotes?.[0] && (
              <div>
                <p className="text-[10px] uppercase text-muted-foreground font-bold">Nota de corazón</p>
                <p className="text-sm font-medium">{product.heartNotes[0]}</p>
              </div>
            )}
            {product.baseNotes?.[0] && (
              <div>
                <p className="text-[10px] uppercase text-muted-foreground font-bold">Nota de fondo</p>
                <p className="text-sm font-medium">{product.baseNotes[0]}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Separator />

      {/* Scent Notes & Ingredients */}
      <div className="grid md:grid-cols-2 gap-10">
        <Card className="border-none shadow-lg bg-secondary/10">
          <CardHeader>
            <CardTitle className="font-headline text-3xl font-bold">Pirámide Olfativa</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {product.topNotes && product.topNotes.length > 0 ? (
              <div className="space-y-1">
                <h4 className="font-bold text-xs uppercase tracking-widest text-accent">Notas de Salida</h4>
                <p className="text-lg">{product.topNotes.join(', ')}</p>
              </div>
            ) : null}
            {product.heartNotes && product.heartNotes.length > 0 ? (
              <div className="space-y-1">
                <h4 className="font-bold text-xs uppercase tracking-widest text-accent">Notas de Corazón</h4>
                <p className="text-lg">{product.heartNotes.join(', ')}</p>
              </div>
            ) : null}
            {product.baseNotes && product.baseNotes.length > 0 ? (
              <div className="space-y-1">
                <h4 className="font-bold text-xs uppercase tracking-widest text-accent">Notas de Fondo</h4>
                <p className="text-lg">{product.baseNotes.join(', ')}</p>
              </div>
            ) : null}
             {(!product.topNotes || product.topNotes.length === 0) && 
              (!product.heartNotes || product.heartNotes.length === 0) && 
              (!product.baseNotes || product.baseNotes.length === 0) && (
                <p className="text-muted-foreground">Información de notas no disponible.</p>
             )}
          </CardContent>
        </Card>
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-3xl font-bold">Ingredientes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {product.ingredients && product.ingredients.length > 0 ? product.ingredients.join(', ') : 'Información de ingredientes no disponible.'}
            </p>
            <p className="text-[10px] mt-6 text-muted-foreground/60 italic">
              shibel enumera los ingredientes de todos sus productos. Consulta el envase para obtener la lista más actualizada.
            </p>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-8">
          <h2 className="font-headline text-4xl font-bold text-center">También te puede gustar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
      
      <Separator />

      {/* Customer Reviews Section */}
      <section className="max-w-4xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <h2 className="font-headline text-4xl font-bold">Reseñas</h2>
          <Button variant="outline">Escribir una Reseña</Button>
        </div>
        {product.reviews && product.reviews.length > 0 ? (
          <div className="grid gap-6">
            {product.reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-secondary/20 rounded-xl border border-dashed border-border">
            <p className="text-muted-foreground">Aún no hay reseñas. ¡Sé el primero en compartir tu opinión!</p>
          </div>
        )}
      </section>
    </div>
  );
}
